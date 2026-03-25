<?php

declare(strict_types=1);

namespace App\Models;

final class TeamMemberModel extends RoutineModel
{
    public function all(bool $onlyActive = false): array
    {
        return $this->list('getTeamMembers', [$onlyActive ? 1 : 0]);
    }

    public function find(int $id): ?array
    {
        return $this->one('getTeamMemberById', [$id]);
    }

    public function create(array $payload): ?array
    {
        return $this->one('createTeamMember', [
            $payload['full_name'],
            $payload['role_title'],
            $payload['bio'] ?? null,
            $payload['image_url'] ?? null,
            $payload['social_url'] ?? null,
            (int) ($payload['is_active'] ?? 1),
            (int) ($payload['display_order'] ?? 0),
        ]);
    }

    public function update(int $id, array $payload): ?array
    {
        return $this->one('updateTeamMember', [
            $id,
            $payload['full_name'],
            $payload['role_title'],
            $payload['bio'] ?? null,
            $payload['image_url'] ?? null,
            $payload['social_url'] ?? null,
            (int) ($payload['is_active'] ?? 1),
            (int) ($payload['display_order'] ?? 0),
        ]);
    }

    public function delete(int $id): bool
    {
        return $this->affectedRows('deleteTeamMember', [$id]) > 0;
    }
}
