<?php

declare(strict_types=1);

namespace App\Models;

final class AdminAuthModel extends RoutineModel
{
    public function findAdminByEmail(string $email): ?array
    {
        return $this->one('getAdminUserByEmail', [$email]);
    }

    public function touchLastLogin(int $adminUserId): ?array
    {
        return $this->one('updateAdminLastLogin', [$adminUserId]);
    }

    public function createSession(
        int $adminUserId,
        string $tokenHash,
        string $expiresAt,
        ?string $ipAddress,
        ?string $userAgent
    ): ?array {
        return $this->one('createAdminSession', [
            $adminUserId,
            $tokenHash,
            $expiresAt,
            $ipAddress,
            $userAgent,
        ]);
    }

    public function getSessionByTokenHash(string $tokenHash): ?array
    {
        return $this->one('getAdminSessionByTokenHash', [$tokenHash]);
    }

    public function revokeSessionByTokenHash(string $tokenHash): bool
    {
        return $this->affectedRows('revokeAdminSessionByTokenHash', [$tokenHash]) > 0;
    }
}
