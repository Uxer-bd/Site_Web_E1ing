<?php
// Envoi des demandes du formulaire vers la boite professionnelle du site.
header('Content-Type: application/json; charset=utf-8');
$TO   = 'infos@e1ing.com';
$FROM = 'infos@e1ing.com';
$SITE = "Groupe E1'ING";

function fail($code, $msg) { http_response_code($code); echo json_encode(['ok' => false, 'error' => $msg]); exit; }
function clean($v, $max) { $v = trim((string)$v); $v = str_replace(["\r", "\n"], ' ', $v); return mb_substr($v, 0, $max); }

if ($_SERVER['REQUEST_METHOD'] !== 'POST') fail(405, 'method');
if (!empty($_POST['website'])) { echo json_encode(['ok' => true]); exit; } // anti-spam

$name = clean($_POST['name'] ?? '', 120);
$phone = clean($_POST['phone'] ?? '', 40);
$email = clean($_POST['email'] ?? '', 160);
$service = clean($_POST['service'] ?? '', 160);
$message = trim((string)($_POST['message'] ?? ''));
$message = mb_substr(str_replace("\r", '', $message), 0, 4000);

if ($name === '' || $message === '') fail(422, 'missing');
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) fail(422, 'email');

// limite simple : 1 envoi / 8 s par visiteur
$key = sys_get_temp_dir() . '/e1ing_form_' . md5($_SERVER['REMOTE_ADDR'] ?? 'x');
if (file_exists($key) && time() - filemtime($key) < 8) fail(429, 'rate');
@touch($key);

$subject = '=?UTF-8?B?' . base64_encode("Nouvelle demande - $name") . '?=';
$body = "Nouvelle demande depuis le site e1ing.com\n\n"
      . "Nom : $name\nTéléphone : " . ($phone ?: '-') . "\nE-mail : " . ($email ?: '-') . "\nService : " . ($service ?: '-')
      . "\n\nMessage :\n$message\n";
$headers = "From: $SITE <$FROM>\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: 8bit\r\n";
if ($email !== '') $headers .= "Reply-To: $name <$email>\r\n";

if (!mail($TO, $subject, $body, $headers, "-f$FROM")) fail(500, 'send');
echo json_encode(['ok' => true]);
