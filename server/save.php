<?php
header('Content-Type: application/json; charset=utf-8');

function reply($code, $payload){
  http_response_code($code);
  echo json_encode($payload, JSON_UNESCAPED_UNICODE);
  exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  reply(405, ['ok' => false, 'errors' => ['server' => 'Метод не поддерживается']]);
}

$data = json_decode(file_get_contents('php://input'), true);
if (!is_array($data)) $data = [];
$str      = fn($k) => is_string($data[$k] ?? null) ? trim($data[$k]) : '';
$fio      = $str('fio');
$phone    = $str('phone');
$email    = $str('email');
$courseId = (int)($data['course_id'] ?? 0);

// серверная валидация дублирует клиентскую — клиенту не доверяем
$errors = [];
if (!preg_match('/^[А-Яа-яЁё\s]+$/u', $fio))                   $errors['fio']   = 'Только кириллица и пробелы';
if (!preg_match('/^\+7\(\d{3}\)-\d{3}-\d{2}-\d{2}$/', $phone)) $errors['phone'] = 'Формат +7(XXX)-XXX-XX-XX';
if (!filter_var($email, FILTER_VALIDATE_EMAIL))                $errors['email'] = 'Некорректный e-mail';
if ($courseId <= 0)                                            $errors['course'] = 'Выберите курс';

try {
  require __DIR__ . '/db.php';

  // курс должен существовать (иначе внешний ключ вызвал бы ошибку 500)
  if ($courseId > 0) {
    $chk = $pdo->prepare('SELECT 1 FROM courses WHERE id = ?');
    $chk->execute([$courseId]);
    if (!$chk->fetchColumn()) $errors['course'] = 'Выберите курс из списка';
  }

  if ($errors) reply(422, ['ok' => false, 'errors' => $errors]);

  // подготовленный запрос — защита от SQL-инъекций
  $stmt = $pdo->prepare(
    'INSERT INTO applications (fio, phone, email, course_id) VALUES (?,?,?,?)'
  );
  $stmt->execute([$fio, $phone, $email, $courseId]);
  reply(200, ['ok' => true, 'id' => $pdo->lastInsertId()]);

} catch (PDOException $e) {
  error_log($e->getMessage());
  reply(500, ['ok' => false, 'errors' => ['server' => 'Ошибка базы данных']]);
}
