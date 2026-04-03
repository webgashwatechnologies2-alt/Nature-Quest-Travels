<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit;
}

require 'PHPMailer/PHPMailerAutoload.php';

// Enable error reporting for debugging
error_reporting(E_ALL);
ini_set('display_errors', 1);

$json = file_get_contents('php://input');
$data = json_decode($json, true);

if (!$data) {
    echo json_encode(["status" => "error", "message" => "Invalid JSON data received"]);
    exit;
}

// Log the received data for debugging
error_log("Form submission received: " . print_r($data, true));

try {
    $mail = new PHPMailer;

    // Enable debug for testing - remove in production
    $mail->SMTPDebug = 2;
    $mail->isSMTP();
    $mail->Host = 'smtp.hostinger.com';
    $mail->SMTPAuth = true;
    $mail->Username = 'info@naturequesttravels.com';
    $mail->Password = 'NatureQuest#@@2026%';
    $mail->SMTPSecure = 'tls';
    $mail->Port = 587;

    $mail->setFrom('info@naturequesttravels.com', 'Nature Quest Website');
    $mail->addAddress('info@naturequesttravels.com');
    $mail->addReplyTo($data['email'], $data['name']);

    $mail->isHTML(true);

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

    $mail->Body = $body;
    $mail->AltBody = strip_tags($body);

    error_log("Attempting to send email...");

    if(!$mail->send()) {
        error_log("Mail sending failed: " . $mail->ErrorInfo);
        echo json_encode(["status" => "error", "message" => "Failed to send email: " . $mail->ErrorInfo]);
    } else {
        error_log("Mail sent successfully!");
        echo json_encode(["status" => "success", "message" => "Message sent successfully!"]);
    }

} catch (Exception $e) {
    error_log("Exception caught: " . $e->getMessage());
    echo json_encode(["status" => "error", "message" => "Exception: " . $e->getMessage()]);
}
?>
