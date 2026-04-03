<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit;
}

require 'PHPMailer/PHPMailerAutoload.php';

$json = file_get_contents('php://input');
$data = json_decode($json, true);

if (!$data) {
    echo json_encode(["status" => "error", "message" => "Invalid data"]);
    exit;
}

$mail = new PHPMailer;

// $mail->SMTPDebug = 2;                               // Enable debug for testing
$mail->isSMTP();                                      // Set mailer to use SMTP
$mail->Host = 'smtp.hostinger.com';                   // Hostinger SMTP
$mail->SMTPAuth = true;                               // Enable SMTP authentication
$mail->Username = 'info@naturequesttravels.com';       // [!] CHECK: guest or quest?
$mail->Password = 'NatureQuest#@@2026%';              // Provided password
$mail->SMTPSecure = 'tls';                            // Use TLS for 587
$mail->Port = 587;                                    // Best port for Hostinger

$mail->setFrom('info@naturequesttravels.com', 'Nature Quest Website');
$mail->addAddress('info@naturequesttravels.com');     // Add a recipient
$mail->addReplyTo($data['email'], $data['name']);

$mail->isHTML(true);                                  // Set email format to HTML

$subject = "New Inquiry: " . (isset($data['form_type']) ? $data['form_type'] : "General Lead");
$mail->Subject = $subject;

$body = "<h2>New Website Inquiry</h2>";
$body .= "<p><strong>Source Form:</strong> " . (isset($data['form_type']) ? $data['form_type'] : "N/A") . "</p>";
$body .= "<p><strong>Name:</strong> " . $data['name'] . "</p>";
$body .= "<p><strong>Email:</strong> " . $data['email'] . "</p>";
$body .= "<p><strong>Phone:</strong> " . (isset($data['phone']) ? $data['phone'] : "N/A") . "</p>";

if (isset($data['city'])) {
    $body .= "<p><strong>City:</strong> " . $data['city'] . "</p>";
}

if (isset($data['package'])) {
    $body .= "<p><strong>Package Interest:</strong> " . $data['package'] . "</p>";
}

if (isset($data['message'])) {
    $body .= "<p><strong>Message:</strong><br/>" . nl2br($data['message']) . "</p>";
}

if (isset($data['subject'])) {
    $body .= "<p><strong>Subject:</strong> " . $data['subject'] . "</p>";
}

$mail->Body    = $body;
$mail->AltBody = strip_tags($body);

if(!$mail->send()) {
    echo json_encode(["status" => "error", "message" => $mail->ErrorInfo]);
} else {
    echo json_encode(["status" => "success", "message" => "Message sent!"]);
}
?>
