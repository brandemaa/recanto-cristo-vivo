<?php

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function send_json_response(int $statusCode, array $payload): never
{
    http_response_code($statusCode);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function sanitize_single_line(mixed $value, int $maxLength): string
{
    if (!is_scalar($value)) {
        return '';
    }

    $text = trim((string) $value);
    $text = preg_replace('/[\r\n]+/', ' ', $text) ?? $text;
    $text = trim($text);

    if (function_exists('mb_substr')) {
        return mb_substr($text, 0, $maxLength, 'UTF-8');
    }

    return substr($text, 0, $maxLength);
}

function sanitize_multiline(mixed $value, int $maxLength): string
{
    if (!is_scalar($value)) {
        return '';
    }

    $text = str_replace(["\r\n", "\r"], "\n", (string) $value);
    $text = trim($text);

    if (function_exists('mb_substr')) {
        return mb_substr($text, 0, $maxLength, 'UTF-8');
    }

    return substr($text, 0, $maxLength);
}

function load_mail_config(): array
{
    $defaults = [
        'RESEND_API_KEY' => '',
        'CONTACT_TO_EMAIL' => 'contato@recantocristovivo.com.br',
        'CONTACT_FROM_EMAIL' => 'Recanto Cristo Vivo <contato@recantocristovivo.com.br>',
    ];

    $envResend = getenv('RESEND_API_KEY');
    $envTo = getenv('CONTACT_TO_EMAIL');
    $envFrom = getenv('CONTACT_FROM_EMAIL');

    if (is_string($envResend) && $envResend !== '') {
        $defaults['RESEND_API_KEY'] = $envResend;
    }
    if (is_string($envTo) && $envTo !== '') {
        $defaults['CONTACT_TO_EMAIL'] = $envTo;
    }
    if (is_string($envFrom) && $envFrom !== '') {
        $defaults['CONTACT_FROM_EMAIL'] = $envFrom;
    }

    $candidatePaths = [
        dirname(__DIR__, 2) . '/recanto-mail-config.php',
        dirname(__DIR__, 3) . '/recanto-mail-config.php',
    ];

    foreach ($candidatePaths as $path) {
        if (@is_file($path) && @is_readable($path)) {
            $loaded = @include $path;
            if (is_array($loaded)) {
                foreach (['RESEND_API_KEY', 'CONTACT_TO_EMAIL', 'CONTACT_FROM_EMAIL'] as $key) {
                    if (isset($loaded[$key]) && is_string($loaded[$key]) && trim($loaded[$key]) !== '') {
                        $defaults[$key] = trim($loaded[$key]);
                    }
                }
                break;
            }
        }
    }

    $defaults['RESEND_API_KEY'] = sanitize_single_line($defaults['RESEND_API_KEY'], 256);
    $defaults['CONTACT_TO_EMAIL'] = sanitize_single_line($defaults['CONTACT_TO_EMAIL'], 200);
    $defaults['CONTACT_FROM_EMAIL'] = sanitize_single_line($defaults['CONTACT_FROM_EMAIL'], 200);

    return $defaults;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    send_json_response(405, [
        'ok' => false,
        'error' => 'Método não permitido.',
    ]);
}

$rawBody = file_get_contents('php://input', false, null, 0, 65537);
if ($rawBody === false) {
    send_json_response(400, [
        'ok' => false,
        'error' => 'Erro ao ler os dados enviados.',
    ]);
}

if (strlen($rawBody) > 65536) {
    send_json_response(413, [
        'ok' => false,
        'error' => 'Requisição muito grande.',
    ]);
}

$body = json_decode($rawBody, true);
if (!is_array($body)) {
    send_json_response(400, [
        'ok' => false,
        'error' => 'Formato de dados inválido.',
    ]);
}

if (trim((string) ($body['website'] ?? '')) !== '') {
    send_json_response(200, [
        'ok' => true,
        'emailDispatched' => false,
        'message' => 'Solicitação registrada! Para atendimento imediato, finalize enviando também pelo botão de WhatsApp ao lado.',
    ]);
}

$typeLabels = [
    'contato' => 'Contato Geral',
    'voluntariado' => 'Inscrição de Voluntário',
    'empresa' => 'Parceria Empresarial',
];

$rawType = sanitize_single_line($body['type'] ?? 'contato', 30);
$formType = array_key_exists($rawType, $typeLabels) ? $rawType : 'contato';

$name = sanitize_single_line($body['name'] ?? '', 150);
$phone = sanitize_single_line($body['phone'] ?? '', 40);
$email = sanitize_single_line($body['email'] ?? '', 200);
$companyName = sanitize_single_line($body['companyName'] ?? '', 150);
$area = sanitize_single_line($body['area'] ?? '', 120);
$availability = sanitize_single_line($body['availability'] ?? '', 120);
$partnershipModel = sanitize_single_line($body['partnershipModel'] ?? '', 120);
$subjectInput = sanitize_single_line($body['subject'] ?? '', 150);
$message = sanitize_multiline($body['message'] ?? '', 5000);

if ($name === '' || $phone === '' || $message === '') {
    send_json_response(400, [
        'ok' => false,
        'error' => 'Preencha pelo menos seu nome, telefone/WhatsApp e mensagem.',
    ]);
}

if ($email !== '' && filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
    send_json_response(400, [
        'ok' => false,
        'error' => 'Informe um endereço de e-mail válido.',
    ]);
}

$lines = [
    'Tipo: ' . $typeLabels[$formType],
    'Nome: ' . $name,
    'Telefone/WhatsApp: ' . $phone,
];

if ($email !== '') {
    $lines[] = 'E-mail: ' . $email;
}
if ($companyName !== '') {
    $lines[] = 'Empresa: ' . $companyName;
}
if ($area !== '') {
    $lines[] = 'Área de Interesse: ' . $area;
}
if ($availability !== '') {
    $lines[] = 'Disponibilidade: ' . $availability;
}
if ($partnershipModel !== '') {
    $lines[] = 'Modelo de Parceria: ' . $partnershipModel;
}
if ($subjectInput !== '') {
    $lines[] = 'Assunto: ' . $subjectInput;
}

$lines[] = '';
$lines[] = 'Mensagem:';
$lines[] = $message;

$bodyText = implode("\n", $lines);
$mailSubject = "[Site Recanto Cristo Vivo] {$typeLabels[$formType]} — {$name}";

$config = load_mail_config();
$resendKey = $config['RESEND_API_KEY'];
$toEmail = $config['CONTACT_TO_EMAIL'];
$fromEmail = $config['CONTACT_FROM_EMAIL'];

$emailDispatched = false;

if ($resendKey !== '' && function_exists('curl_init')) {
    $payloadData = [
        'from' => $fromEmail,
        'to' => [$toEmail],
        'subject' => $mailSubject,
        'text' => $bodyText,
    ];
    if ($email !== '') {
        $payloadData['reply_to'] = $email;
    }

    $ch = curl_init('https://api.resend.com/emails');
    if ($ch === false) {
        error_log('[Recanto Contact] curl_init failed.');
        send_json_response(502, [
            'ok' => false,
            'error' => 'Não foi possível enviar o e-mail automático no momento. Use o botão de WhatsApp abaixo para falar direto com nossa equipe.',
        ]);
    }

    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_HTTPHEADER => [
            'Authorization: Bearer ' . $resendKey,
            'Content-Type: application/json',
        ],
        CURLOPT_POSTFIELDS => json_encode($payloadData, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 12,
        CURLOPT_CONNECTTIMEOUT => 5,
        CURLOPT_SSL_VERIFYPEER => true,
    ]);

    $responseBody = curl_exec($ch);
    $httpCode = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $curlError = curl_error($ch);
    curl_close($ch);

    if ($responseBody === false || $httpCode < 200 || $httpCode >= 300) {
        error_log(sprintf('[Recanto Contact] Resend dispatch failed (%d): %s %s', $httpCode, $curlError, is_string($responseBody) ? $responseBody : ''));
        send_json_response(502, [
            'ok' => false,
            'error' => 'Não foi possível enviar o e-mail automático no momento. Use o botão de WhatsApp abaixo para falar direto com nossa equipe.',
        ]);
    }

    $emailDispatched = true;
} else {
    $encodedSubject = '=?UTF-8?B?' . base64_encode($mailSubject) . '?=';
    $mailHeaders = [
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'From: ' . $fromEmail,
    ];
    if ($email !== '') {
        $mailHeaders[] = 'Reply-To: ' . $email;
    }

    $sent = @mail($toEmail, $encodedSubject, $bodyText, implode("\r\n", $mailHeaders));
    if ($sent) {
        $emailDispatched = true;
    } else {
        error_log('[Recanto Contact] PHP mail() unavailable or returned false for ' . $toEmail);
    }
}

send_json_response(200, [
    'ok' => true,
    'emailDispatched' => $emailDispatched,
    'message' => $emailDispatched
        ? 'Mensagem enviada para a equipe do Recanto Cristo Vivo! Em breve entraremos em contato.'
        : 'Solicitação registrada! Para atendimento imediato, finalize enviando também pelo botão de WhatsApp ao lado.',
]);
