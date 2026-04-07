<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Core\ApiException;
use App\Core\Request;

final class AdminAuthController extends AdminBaseController
{
    public function login(Request $request, array $params = []): array
    {
        $payload = $request->body();
        $this->requireFields($payload, ['email', 'password']);

        $email = trim((string) $payload['email']);
        $password = (string) $payload['password'];

        $admin = $this->adminAuth->findAdminByEmail($email);
        if ($admin === null || !password_verify($password, (string) $admin['password_hash'])) {
            throw new ApiException('Invalid admin credentials.', 401);
        }

        $token = bin2hex(random_bytes(40));
        $tokenHash = hash('sha256', $token);
        $expiresAt = date('Y-m-d H:i:s', time() + (60 * 60 * 12));

        $ipAddress = isset($_SERVER['REMOTE_ADDR']) ? (string) $_SERVER['REMOTE_ADDR'] : null;
        $userAgent = $this->toStringOrNull($request->header('User-Agent'));
        if ($userAgent !== null) {
            $userAgent = substr($userAgent, 0, 255);
        }

        $this->adminAuth->createSession(
            (int) $admin['id'],
            $tokenHash,
            $expiresAt,
            $ipAddress,
            $userAgent
        );

        $adminInfo = $this->adminAuth->touchLastLogin((int) $admin['id']);

        return $this->ok([
            'token_type' => 'Bearer',
            'access_token' => $token,
            'expires_at' => $expiresAt,
            'admin' => $adminInfo,
        ], 200, 'Admin authenticated.');
    }

    public function me(Request $request, array $params = []): array
    {
        $auth = $this->requireAdmin($request);
        $session = $auth['session'];

        return $this->ok([
            'id' => (int) $session['admin_user_id'],
            'full_name' => $session['full_name'],
            'email' => $session['email'],
            'role' => $session['role'],
            'session_id' => (int) $session['session_id'],
            'session_expires_at' => $session['expires_at'],
        ]);
    }

    public function logout(Request $request, array $params = []): array
    {
        $auth = $this->requireAdmin($request);
        $this->adminAuth->revokeSessionByTokenHash((string) $auth['token_hash']);

        return $this->ok(null, 200, 'Admin session revoked.');
    }
}
