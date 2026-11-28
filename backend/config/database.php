<?php
declare(strict_types=1);

$host = 'localhost';
$db   = 'galvastock_actividad4';
$user = 'root';
$pass = ''; // Ajusta este valor si tu MySQL tiene contraseña.

$dsn = "mysql:host={$host};dbname={$db};charset=utf8mb4";

try {
    $pdo = new PDO($dsn, $user, $pass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['error' => 'No fue posible conectar con la base de datos.']);
    exit;
}
