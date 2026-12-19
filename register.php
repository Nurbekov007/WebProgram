<?php
require __DIR__ . '/db.php';
$name = clean_text($_POST['full_name'] ?? '');
$email = clean_text($_POST['email'] ?? '');
$interest = clean_text($_POST['interest'] ?? '');
$consent = ($_POST['consent'] ?? '') === '1';
$allowed = ['Painting & Colour','Graphic Design','Ceramics & Clay','Creative Writing','Not sure yet'];
if (mb_strlen($name) < 2 || mb_strlen($name) > 100) respond(false, 'Enter a name between 2 and 100 characters.', 422);
if (!valid_email($email) || mb_strlen($email) > 150) respond(false, 'Enter a valid email address.', 422);
if (!in_array($interest, $allowed, true)) respond(false, 'Choose a valid workshop interest.', 422);
if (!$consent) respond(false, 'Consent is required to submit the form.', 422);
$stmt = $pdo->prepare('INSERT INTO guests (full_name, email, interest, consent) VALUES (:name, :email, :interest, :consent)');
$stmt->execute(['name'=>$name, 'email'=>$email, 'interest'=>$interest, 'consent'=>1]);
respond(true, 'Thank you! Your guest profile has been created.');