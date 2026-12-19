<?php
require __DIR__ . '/db.php';
$name = clean_text($_POST['name'] ?? '');
$email = clean_text($_POST['email'] ?? '');
$subject = clean_text($_POST['subject'] ?? '');
$message = clean_text($_POST['message'] ?? '');
if (mb_strlen($name) < 2 || mb_strlen($name) > 100) respond(false, 'Enter a valid name.', 422);
if (!valid_email($email) || mb_strlen($email) > 150) respond(false, 'Enter a valid email address.', 422);
if (mb_strlen($subject) < 2 || mb_strlen($subject) > 160) respond(false, 'Enter a subject.', 422);
if (mb_strlen($message) < 10 || mb_strlen($message) > 2000) respond(false, 'Message must contain 10–2000 characters.', 422);
$stmt = $pdo->prepare('INSERT INTO feedback (sender_name, email, subject, message) VALUES (:name, :email, :subject, :message)');
$stmt->execute(['name'=>$name, 'email'=>$email, 'subject'=>$subject, 'message'=>$message]);
respond(true, 'Your message has been sent. Thank you for contacting Palette.');