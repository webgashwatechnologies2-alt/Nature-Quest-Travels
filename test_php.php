<?php
// Simple test to check if PHP is working
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

echo json_encode([
    "status" => "success", 
    "message" => "PHP is working correctly",
    "timestamp" => date("Y-m-d H:i:s"),
    "server_info" => [
        "PHP Version" => PHP_VERSION,
        "Server" => $_SERVER['SERVER_SOFTWARE'] ?? "Unknown",
        "Request Method" => $_SERVER['REQUEST_METHOD'] ?? "Unknown",
        "Content Type" => $_SERVER['CONTENT_TYPE'] ?? "Not set"
    ]
]);
?>
