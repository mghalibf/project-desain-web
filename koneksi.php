<?php
$host = "localhost";
$user = "root";
$pass = "";
$db   = "bantu_id";

$conn = mysqli_connect($host, $user, $pass, $db);

if (!$conn) {
    http_response_code(500);
    die(json_encode(["error" => "Koneksi database gagal: " . mysqli_connect_error()]));
}
?>