<?php
$host = getenv('DB_HOST') ?: 'db';
$db   = getenv('DB_NAME') ?: 'notoo_db';
$user = getenv('DB_USER') ?: 'postgres';
$pass = getenv('DB_PASS') ?: 'password';
$port = getenv('DB_PORT') ?: '5432';

// No fallback on purpose: a secret written in the source lets anyone forge a login.
$jwtSecret = getenv('JWT_SECRET');
if (!$jwtSecret || strlen($jwtSecret) < 32) {
    error_log('JWT_SECRET is missing or shorter than 32 characters');
    http_response_code(500);
    exit(json_encode(['error' => 'Server is not configured']));
}
define('JWT_SECRET', $jwtSecret);

$dsn = "pgsql:host=$host;port=$port;dbname=$db";
$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => true,
];
try {
     $pdo = new PDO($dsn, $user, $pass, $options);
} catch (PDOException $e) {
     throw new PDOException($e->getMessage(), (int)$e->getCode());
}
?>
