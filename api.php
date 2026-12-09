<?php
header('Content-Type: application/json; charset=utf-8');
require_once 'koneksi.php';
mysqli_set_charset($conn, 'utf8mb4');

$action = $_GET['action'] ?? '';
$input  = json_decode(file_get_contents('php://input'), true) ?? $_POST;

function out($data, $code = 200) {
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

function ensureUser($conn, $uid, $nameCust = 'Kamu', $nameHelp = 'Helper Bantu', $emoji = '🧑', $isBot = 0) {
    if (!$uid) return;
    $stmt = $conn->prepare("INSERT IGNORE INTO users (uid, name_customer, name_helper, emoji, is_bot) VALUES (?, ?, ?, ?, ?)");
    $stmt->bind_param("ssssi", $uid, $nameCust, $nameHelp, $emoji, $isBot);
    $stmt->execute();
    $stmt->close();
}

function addMsg($conn, $orderId, $sender, $text) {
    // Sesuaikan nama kolom 'sender' dan 'text' jika berbeda di baris 37+ database.sql kamu
    $stmt = $conn->prepare("INSERT INTO messages (order_id, sender, text) VALUES (?, ?, ?)");
    $stmt->bind_param("iss", $orderId, $sender, $text);
    $stmt->execute();
    $stmt->close();
}

switch ($action) {

    // 1. Sinkronisasi data profil, order, dan chat ke browser
    case 'sync':
        $uid  = trim($_GET['uid'] ?? $input['uid'] ?? '');
        $role = trim($_GET['role'] ?? $input['role'] ?? 'customer');
        if (!$uid) out(['error' => 'UID wajib dikirim'], 400);

        ensureUser($conn, $uid);
        if ($role === 'helper') {
            $stmt = $conn->prepare("UPDATE users SET helper_seen = NOW() WHERE uid = ?");
            $stmt->bind_param("s", $uid);
            $stmt->execute();
            $stmt->close();
        }

        // Ambil profil user
        $stmt = $conn->prepare("SELECT * FROM users WHERE uid = ?");
        $stmt->bind_param("s", $uid);
        $stmt->execute();
        $profile = $stmt->get_result()->fetch_assoc();
        $stmt->close();

        // Ambil daftar order terkait user atau order yang masih open
        $stmt = $conn->prepare("
            SELECT o.*, 
                   uc.name_customer AS cust_name, 
                   uh.name_helper AS helper_name
            FROM orders o
            LEFT JOIN users uc ON o.customer_uid = uc.uid
            LEFT JOIN users uh ON o.helper_uid = uh.uid
            WHERE o.customer_uid = ? OR o.helper_uid = ? OR o.status = 'open'
            ORDER BY o.id DESC
        ");
        $stmt->bind_param("ss", $uid, $uid);
        $stmt->execute();
        $resOrders = $stmt->get_result();

        $orders = [];
        while ($row = $resOrders->fetch_assoc()) {
            $oid = (int)$row['id'];
            $mStmt = $conn->prepare("SELECT id, sender AS `from`, text, UNIX_TIMESTAMP(created)*1000 AS t FROM messages WHERE order_id = ? ORDER BY id ASC");
            $mStmt->bind_param("i", $oid);
            $mStmt->execute();
            $row['msgs'] = $mStmt->get_result()->fetch_all(MYSQLI_ASSOC);
            $mStmt->close();
            $orders[] = $row;
        }
        $stmt->close();

        out(['ok' => true, 'profile' => $profile, 'orders' => $orders]);
        break;

    // 2. Simpan perubahan nama tampilan profil
    case 'save_profile':
        $uid  = trim($input['uid'] ?? '');
        $role = trim($input['role'] ?? 'customer');
        $name = trim($input['name'] ?? '');
        if (!$uid || !$name) out(['error' => 'Data profil tidak lengkap'], 400);

        ensureUser($conn, $uid);
        $col = ($role === 'helper') ? 'name_helper' : 'name_customer';
        $stmt = $conn->prepare("UPDATE users SET $col = ? WHERE uid = ?");
        $stmt->bind_param("ss", $name, $uid);
        $stmt->execute();
        $stmt->close();

        out(['ok' => true]);
        break;

    // 3. Buat order baru (dari pick() atau demoOrder())
    case 'create_order':
        $custUid    = trim($input['customer_uid'] ?? '');
        $helperUid  = trim($input['helper_uid'] ?? '');
        $helperName = trim($input['helper_name'] ?? 'Helper Bantu');
        $loc        = trim($input['loc'] ?? '');
        $descr      = trim($input['descr'] ?? '');
        $price      = (int)($input['price'] ?? 0);
        $isBot      = (int)($input['is_bot'] ?? 0);

        if (!$custUid || !$loc || !$descr) out(['error' => 'Lokasi dan deskripsi wajib diisi'], 400);

        ensureUser($conn, $custUid);
        if ($helperUid !== '') {
            ensureUser($conn, $helperUid, 'Kamu', $helperName, '🧑‍🔧', $isBot);
            $stmt = $conn->prepare("INSERT INTO orders (customer_uid, helper_uid, loc, descr, status, price) VALUES (?, ?, ?, ?, 'open', ?)");
            $stmt->bind_param("ssssi", $custUid, $helperUid, $loc, $descr, $price);
        } else {
            $stmt = $conn->prepare("INSERT INTO orders (customer_uid, loc, descr, status, price) VALUES (?, ?, ?, 'open', ?)");
            $stmt->bind_param("sssi", $custUid, $loc, $descr, $price);
        }

        $stmt->execute();
        $orderId = $stmt->insert_id;
        $stmt->close();

        addMsg($conn, $orderId, 'sys', "Order dikirim ke {$helperName}. Menunggu helper menerima…");
        out(['ok' => true, 'order_id' => $orderId]);
        break;

    // 4. Helper mengambil order masuk (take())
    case 'take_order':
        $orderId   = (int)($input['order_id'] ?? 0);
        $helperUid = trim($input['helper_uid'] ?? '');
        if (!$orderId || !$helperUid) out(['error' => 'Order ID dan Helper UID wajib diisi'], 400);

        ensureUser($conn, $helperUid);
        $stmt = $conn->prepare("UPDATE orders SET helper_uid = ?, status = 'chat' WHERE id = ? AND status = 'open'");
        $stmt->bind_param("si", $helperUid, $orderId);
        $stmt->execute();
        $stmt->close();

        addMsg($conn, $orderId, 'sys', 'Helper menerima order. Silakan negosiasi harga & detail.');
        out(['ok' => true]);
        break;

    // 5. Kirim pesan chat (send())
    case 'send_message':
        $orderId = (int)($input['order_id'] ?? 0);
        $sender  = trim($input['sender'] ?? 'customer');
        $text    = trim($input['text'] ?? '');
        if (!$orderId || !$text) out(['error' => 'Pesan kosong'], 400);

        addMsg($conn, $orderId, $sender, $text);
        out(['ok' => true]);
        break;

    // 6. Sepakati harga (agree()) -> otomatis 'ongoing' jika keduanya sepakat
    case 'agree_order':
        $orderId = (int)($input['order_id'] ?? 0);
        $role    = trim($input['role'] ?? 'customer');
        if (!$orderId) out(['error' => 'Order ID tidak valid'], 400);

        $col   = ($role === 'helper') ? 'agree_h' : 'agree_c';
        $label = ($role === 'helper') ? 'Helper' : 'Customer';

        $stmt = $conn->prepare("UPDATE orders SET $col = 1 WHERE id = ?");
        $stmt->bind_param("i", $orderId);
        $stmt->execute();
        $stmt->close();

        addMsg($conn, $orderId, 'sys', "{$label} menyetujui kesepakatan");

        // Cek apakah customer dan helper sama-sama sudah sepakat
        $chk = $conn->prepare("SELECT price, agree_c, agree_h FROM orders WHERE id = ?");
        $chk->bind_param("i", $orderId);
        $chk->execute();
        $ord = $chk->get_result()->fetch_assoc();
        $chk->close();

        if ($ord && (int)$ord['agree_c'] === 1 && (int)$ord['agree_h'] === 1) {
            $upd = $conn->prepare("UPDATE orders SET status = 'ongoing' WHERE id = ?");
            $upd->bind_param("i", $orderId);
            $upd->execute();
            $upd->close();
            $harga = number_format((int)$ord['price'], 0, ',', '.');
            addMsg($conn, $orderId, 'sys', "Kesepakatan tercapai di Rp{$harga}. Pekerjaan dimulai 🚀");
        }

        out(['ok' => true]);
        break;

    // 7. Ubah harga negosiasi (renego())
    case 'renego_order':
        $orderId = (int)($input['order_id'] ?? 0);
        $price   = (int)($input['price'] ?? 0);
        if (!$orderId || $price <= 0) out(['error' => 'Harga baru tidak valid'], 400);

        $stmt = $conn->prepare("UPDATE orders SET price = ?, agree_c = 0, agree_h = 0 WHERE id = ?");
        $stmt->bind_param("ii", $price, $orderId);
        $stmt->execute();
        $stmt->close();

        $harga = number_format($price, 0, ',', '.');
        addMsg($conn, $orderId, 'sys', "Perjanjian diubah: harga Rp{$harga}. Kesepakatan dihapus, setujui ulang.");
        out(['ok' => true]);
        break;

    // 8. Helper menandai pekerjaan selesai (finish())
    case 'finish_order':
        $orderId = (int)($input['order_id'] ?? 0);
        if (!$orderId) out(['error' => 'Order ID tidak valid'], 400);

        $stmt = $conn->prepare("UPDATE orders SET status = 'done' WHERE id = ?");
        $stmt->bind_param("i", $orderId);
        $stmt->execute();
        $stmt->close();

        addMsg($conn, $orderId, 'sys', 'Helper menandai order selesai ✅');
        out(['ok' => true]);
        break;

    // 9. Customer memberi rating & ulasan (rate())
    case 'rate_order':
        $orderId = (int)($input['order_id'] ?? 0);
        $rating  = max(1, min(5, (int)($input['rating'] ?? 5)));
        $review  = trim($input['review'] ?? '');
        if (!$orderId) out(['error' => 'Order ID tidak valid'], 400);

        $stmt = $conn->prepare("UPDATE orders SET rating = ?, review = ?, status = 'rated' WHERE id = ?");
        $stmt->bind_param("isi", $rating, $review, $orderId);
        $stmt->execute();
        $stmt->close();

        out(['ok' => true]);
        break;

    default:
        out(['error' => 'Action tidak dikenali'], 404);
}