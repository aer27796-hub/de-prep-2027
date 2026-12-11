<?php
// Подключение к БД. Пользователь portal создаётся скриптом db/user.sql.
// Если MySQL слушает не порт 3306 — поменяй $port.
$host = 'localhost';
$port = 3306;
$db   = 'language_portal';
$user = 'portal';
$pass = 'portal123';

$pdo = new PDO(
  "mysql:host=$host;port=$port;dbname=$db;charset=utf8mb4",
  $user, $pass,
  [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]
);
