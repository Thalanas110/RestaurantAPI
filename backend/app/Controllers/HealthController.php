<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Core\Controller;
use App\Core\Request;

final class HealthController extends Controller
{
    public function index(Request $request, array $params = []): array
    {
        return $this->ok([
            'service' => 'restaurant-api',
            'status' => 'healthy',
            'timestamp' => date(DATE_ATOM),
        ]);
    }
}
