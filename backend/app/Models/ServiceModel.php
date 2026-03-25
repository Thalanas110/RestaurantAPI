<?php

declare(strict_types=1);

namespace App\Models;

final class ServiceModel extends RoutineModel
{
    public function all(bool $onlyActive = false): array
    {
        return $this->list('getServices', [$onlyActive ? 1 : 0]);
    }

    public function find(int $id): ?array
    {
        return $this->one('getServiceById', [$id]);
    }

    public function create(array $payload): ?array
    {
        return $this->one('createService', [
            $payload['title'],
            $payload['description'],
            $payload['icon'] ?? null,
            (int) ($payload['is_active'] ?? 1),
            (int) ($payload['display_order'] ?? 0),
        ]);
    }

    public function update(int $id, array $payload): ?array
    {
        return $this->one('updateService', [
            $id,
            $payload['title'],
            $payload['description'],
            $payload['icon'] ?? null,
            (int) ($payload['is_active'] ?? 1),
            (int) ($payload['display_order'] ?? 0),
        ]);
    }

    public function delete(int $id): bool
    {
        return $this->affectedRows('deleteService', [$id]) > 0;
    }
}

