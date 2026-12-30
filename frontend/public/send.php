<?php
/*
 * Receives the contact and search forms and emails them to the office from this hosting account.
 * No outside service sees the messages, and nothing is stored on the server except short-lived counters against spam.
 */
declare(strict_types=1);
ini_set('display_errors', '0');

const OFFICE = 'info@ethiopianfamilysearch.com';
const HOSTS = ['ethiopianfamilysearch.com', 'www.ethiopianfamilysearch.com'];
const SUBJECTS = ['New message from the website', 'New search request from the website'];
// Form field => name in the email. Anything else that is sent is ignored.
const FIELDS = [
    'name' => 'Name', 'email' => 'Email', 'phone' => 'Phone', 'country' => 'Country', 'writing_as' => 'Writing as',
    'relationship' => 'Who they are', 'looking_for' => 'Looking for', 'known_names' => 'Known names', 'places' => 'Places',
    'years' => 'Years', 'previous_search' => 'Searched before', 'documents' => 'Documents they have', 'message' => 'Message',
    'consent' => 'Agreed to be contacted', 'website_language' => 'Website language',
];

function answer(int $code, bool $ok, string $message = ''): void
{
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Robots-Tag: noindex');
    echo json_encode(['success' => $ok, 'message' => $message]);
    exit;
}

/** Counts one message against a limit. Returns false when the limit is reached. */
function allow(string $dir, string $key, int $max, int $seconds): bool
{
    $file = fopen("$dir/" . hash('sha256', $key), 'c+');
    if (!$file || !flock($file, LOCK_EX)) {
        return true; // Never lose a family's message because a counter failed.
    }
    $now = time();
    $times = array_filter(array_map('intval', explode(' ', (string) stream_get_contents($file))), function ($t) use ($now, $seconds) {
        return $t > $now - $seconds;
    });
    $ok = count($times) < $max;
    if ($ok) {
        $times[] = $now;
    }
    ftruncate($file, 0);
    rewind($file);
    fwrite($file, implode(' ', $times));
    fclose($file);
    return $ok;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    answer(405, false, 'Use the form on the website.');
}
if (!in_array(parse_url($_SERVER['HTTP_ORIGIN'] ?? '', PHP_URL_HOST), HOSTS, true)) {
    answer(403, false, 'Use the form on the website.');
}
$raw = (string) file_get_contents('php://input', false, null, 0, 60001);
$data = strlen($raw) <= 60000 ? json_decode($raw, true) : null;
if (!is_array($data)) {
    answer(400, false, 'The form could not be read.');
}
if (!empty($data['botcheck'])) {
    answer(200, true); // Only robots tick the hidden box.
}

$lines = [];
$values = [];
foreach (FIELDS as $field => $label) {
    $value = $data[$field] ?? '';
    if (!is_string($value) || !preg_match('//u', $value)) {
        continue;
    }
    // Plain text only: drop control characters, but keep line breaks.
    $value = trim((string) preg_replace('/[^\P{C}\n]/u', '', str_replace("\r\n", "\n", $value)));
    if ($value !== '') {
        $values[$field] = $value;
        $lines[] = strpos($value, "\n") !== false || $field === 'message' ? "\n$label:\n$value\n" : "$label: $value";
    }
}
$email = $values['email'] ?? '';
if (empty($values['name']) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    answer(422, false, 'Name and a valid email address are needed.');
}

// Counters live outside public_html. Addresses are only kept as hashes, for a day at most.
$dir = dirname(__DIR__) . '/efs-private/form-limits';
if (is_dir($dir) || @mkdir($dir, 0700, true)) {
    foreach (glob("$dir/*") ?: [] as $old) {
        if (filemtime($old) < time() - 86400) {
            @unlink($old);
        }
    }
    if (!allow($dir, ($_SERVER['REMOTE_ADDR'] ?? '') . date('Y-m-d'), 6, 3600) || !allow($dir, 'everyone', 200, 86400)) {
        answer(429, false, 'Too many messages. Please try later.');
    }
}

$subject = in_array($data['subject'] ?? '', SUBJECTS, true) ? $data['subject'] : SUBJECTS[0];
$headers = [
    'From' => 'Ethiopian Family Search website <' . OFFICE . '>',
    'Reply-To' => $email,
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/plain; charset=utf-8',
    'Content-Transfer-Encoding' => 'base64',
];
$body = implode("\n", $lines) . "\n\n--\nSent from the form on ethiopianfamilysearch.com. Press Reply to answer this person.\n";
$sent = mail(OFFICE, $subject, chunk_split(base64_encode($body)), $headers, '-f' . OFFICE);
answer($sent ? 200 : 500, $sent, $sent ? '' : 'The message could not be sent.');
