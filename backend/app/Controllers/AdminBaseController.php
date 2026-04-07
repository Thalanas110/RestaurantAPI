<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Core\ApiException;
use App\Core\Controller;
use App\Core\Request;
use App\Models\AdminAuthModel;

abstract class AdminBaseController extends Controller
{
    protected AdminAuthModel $adminAuth;

    public function __construct()
    {
        $this->adminAuth = new AdminAuthModel();
    }

    protected function requireAdmin(Request $request): array
    {
        $authorization = (string) $request->header('Authorization', '');
        if (!preg_match('/^Bearer\s+(.+)$/i', $authorization, $matches)) {
            throw new ApiException('Unauthorized. Missing bearer token.', 401);
        }

        $token = trim((string) $matches[1]);
        if ($token === '') {
            throw new ApiException('Unauthorized. Invalid bearer token.', 401);
        }

        $tokenHash = hash('sha256', $token);
        $session = $this->adminAuth->getSessionByTokenHash($tokenHash);
        if ($session === null) {
            throw new ApiException('Unauthorized. Session expired or invalid.', 401);
        }

        return [
            'token' => $token,
            'token_hash' => $tokenHash,
            'session' => $session,
        ];
    }
}
