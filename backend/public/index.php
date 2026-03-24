<?php

declare(strict_types=1);

use App\Core\Application;

$vendorAutoload = dirname(__DIR__) . '/vendor/autoload.php';
if (!is_file($vendorAutoload)) {
    http_response_code(500);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode([
        'success' => false,
        'message' => 'Composer autoload file not found. Run composer install in backend folder.',
    ]);
    exit;
}
require $vendorAutoload;

/** @var Application $app */
$app = require dirname(__DIR__) . '/app/bootstrap.php';
$app->run();
