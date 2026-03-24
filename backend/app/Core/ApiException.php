<?php

declare(strict_types=1);

namespace App\Core;

use RuntimeException;

class ApiException extends RuntimeException
{
    private int $statusCode;

    public function __construct(string $message, int $statusCode = 400)
    {
        $this->statusCode = $statusCode;
        parent::__construct($message, $statusCode);
    }

    public function statusCode(): int
    {
        return $this->statusCode;
    }
}
