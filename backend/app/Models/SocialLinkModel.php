<?php

declare(strict_types=1);

namespace App\Models;

final class SocialLinkModel extends RoutineModel
{
    public function all(bool $onlyActive = false): array
    {
        return $this->list('getSocialLinks', [$onlyActive ? 1 : 0]);
    }

    public function find(int $id): ?array
    {
        return $this->one('getSocialLinkById', [$id]);
    }

    public function create(array $payload): ?array
    {
        return $this->one('createSocialLink', [
            $payload['platform'],
            $payload['url'],
            (int) ($payload['is_active'] ?? 1),
            (int) ($payload['display_order'] ?? 0),
        ]);
    }

    public function update(int $id, array $payload): ?array
    {
        return $this->one('updateSocialLink', [
            $id,
            $payload['platform'],
            $payload['url'],
            (int) ($payload['is_active'] ?? 1),
            (int) ($payload['display_order'] ?? 0),
        ]);
    }

    public function delete(int $id): bool
    {
        return $this->affectedRows('deleteSocialLink', [$id]) > 0;
    }
}
