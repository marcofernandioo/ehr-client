<?php
session_start();

$host = getenv('DB_HOST') ?: 'srv161.niagahoster.com';
$port = getenv('DB_PORT') ?: '3306';
$user = getenv('DB_USER') ?: 'n1806602_mutifa';
$pass = getenv('DB_PASS') ?: 'n1806602_mutifa';
$dbname_forms = getenv('DB_NAME') ?: 'n1806602_mutifa';

$timezone = getenv('APP_TIMEZONE') ?: 'Asia/Jakarta';
date_default_timezone_set($timezone);

try {
    
    $conn_forms = new PDO("mysql:host=$host;port=$port;dbname=$dbname_forms", $user, $pass);
    $conn_forms->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $conn_forms->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_WARNING);    
    
} catch (PDOException $eX) {
    echo json_encode(array('success' => false, 'message' => "[1] Something when wrong!"));
    die();
}