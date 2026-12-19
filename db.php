<?php
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
$configPath = __DIR__ . '/config.php';
if (!file_exists($configPath)) {
  http_response_code(503);
  echo json_encode(['success'=>false,'message'=>'Database configuration is missing. Copy config.example.php to config.php.']);
  exit;
}
$config = require $configPath;
try {
  $dsn = "mysql:host={$config['host']};dbname={$config['database']};charset={$config['charset']}";
  $pdo = new PDO($dsn, $config['username'], $config['password'], [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES => false
  ]);
} catch (Throwable $e) {
  http_response_code(503);
  echo json_encode(['success'=>false,'message'=>'Database connection is unavailable. Check the local configuration.']);
  exit;
}
function clean_text($value) { return trim((string)$value); }
function valid_email($email) { return filter_var($email, FILTER_VALIDATE_EMAIL) !== false; }
function respond($success, $message, $status=200) {
  http_response_code($status);
  echo json_encode(['success'=>$success, 'message'=>$message]);
  exit;
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') respond(false, 'Method not allowed.', 405);