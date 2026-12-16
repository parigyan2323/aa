<?php
// Deploy this file as /api/contact.php on a PHP 8+ host. No external mail service is required to save messages.
declare(strict_types=1);

function respond(int $status, array $data): void {
    http_response_code($status);
    header('Cache-Control: no-store');
    $accept = $_SERVER['HTTP_ACCEPT'] ?? '';
    if (str_contains($accept, 'text/html') && !str_contains($accept, 'application/json')) {
        header('Content-Type: text/html; charset=utf-8');
        $title = $status === 200 ? 'Thank you for saying hello!' : 'Something went wrong.';
        $message = htmlspecialchars($data['message'] ?? '', ENT_QUOTES, 'UTF-8');
        echo '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>' . $title . '</title><body style="font-family:system-ui;background:#f6f4ed;color:#24372e;padding:10%;"><h1>' . $title . '</h1><p>' . $message . '</p><a href="/#contact">Back to the profile</a></body></html>';
    } else {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    }
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['success' => false, 'message' => 'Please use POST to send a message.']);
}
$contentType = $_SERVER['CONTENT_TYPE'] ?? '';
if (str_contains($contentType, 'application/json')) {
    $raw = file_get_contents('php://input', false, null, 0, 25001);
    if ($raw === false || strlen($raw) > 25000) respond(413, ['success' => false, 'message' => 'Your message is too long.']);
    $input = json_decode($raw, true);
    if (!is_array($input)) respond(400, ['success' => false, 'message' => 'Please send a valid message.']);
} elseif (str_contains($contentType, 'application/x-www-form-urlencoded') || str_contains($contentType, 'multipart/form-data')) {
    $input = $_POST;
} else {
    respond(415, ['success' => false, 'message' => 'Please send your message using the contact form.']);
}

function field(array $input, string $key): string { return isset($input[$key]) && is_string($input[$key]) ? trim($input[$key]) : ''; }
function textLength(string $text): int { return function_exists('mb_strlen') ? mb_strlen($text, 'UTF-8') : (preg_match_all('/./us', $text) ?: 0); }
$name = field($input, 'name');
$email = field($input, 'email');
$message = field($input, 'message');
$topic = field($input, 'topic');
$website = field($input, 'website');
if ($website !== '') respond(200, ['success' => true, 'message' => 'Thank you for saying hello!']);
if (mb_strlen($name) < 2 || mb_strlen($name) > 100) respond(422, ['success' => false, 'message' => 'Please enter a name between 2 and 100 characters.']);
if (strlen($email) > 254 || !filter_var($email, FILTER_VALIDATE_EMAIL)) respond(422, ['success' => false, 'message' => 'Please enter a valid email address.']);
if (textLength($message) < 10 || textLength($message) > 5000) respond(422, ['success' => false, 'message' => 'Please enter a message between 10 and 5,000 characters.']);
if (!in_array($topic, ['A conversation', 'Collaboration', 'Speaking & events', 'Something else'], true)) $topic = 'A conversation';
$directory = getenv('CONTACT_STORAGE_DIR') ?: dirname(__DIR__, 2) . '/data';
if (!is_dir($directory) && !@mkdir($directory, 0700, true) && !is_dir($directory)) respond(500, ['success' => false, 'message' => 'Your message could not be saved. Please try again.']);
$record = json_encode(['name' => $name, 'email' => $email, 'topic' => $topic, 'message' => $message, 'receivedAt' => gmdate('c')], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
$file = $directory . '/messages.jsonl';
if (@file_put_contents($file, $record . PHP_EOL, FILE_APPEND | LOCK_EX) === false) respond(500, ['success' => false, 'message' => 'Your message could not be saved. Please try again.']);
@chmod($file, 0600);
respond(200, ['success' => true, 'message' => 'Thank you for saying hello! Your message has been received.']);
