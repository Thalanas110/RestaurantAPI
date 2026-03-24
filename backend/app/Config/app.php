<?php

declare(strict_types=1);

return [
    'name' => $_ENV['APP_NAME'] ?? 'Restaurant API',
    'env' => $_ENV['APP_ENV'] ?? 'production',
    'debug' => filter_var($_ENV['APP_DEBUG'] ?? false, FILTER_VALIDATE_BOOLEAN),
    'url' => $_ENV['APP_URL'] ?? 'http://localhost',
    'base_path' => $_ENV['APP_BASE_PATH'] ?? '',
    'cors_origin' => $_ENV['APP_CORS_ORIGIN'] ?? '*',
];
