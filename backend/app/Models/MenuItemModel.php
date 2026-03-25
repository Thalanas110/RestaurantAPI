<?php

declare(strict_types=1);

namespace App\Models;

final class MenuItemModel extends RoutineModel
{
    public function all(?int $categoryId = null, bool $onlyAvailable = false): array
    {
        return $this->list('getMenuItems', [$categoryId, $onlyAvailable ? 1 : 0]);
    }

    public function find(int $id): ?array
    {
        return $this->one('getMenuItemById', [$id]);
    }

    public function create(array $payload): ?array
    {
        return $this->one('createMenuItem', [
            (int) $payload['category_id'],
            $payload['name'],
            $payload['description'] ?? null,
            (float) $payload['price'],
            $payload['image_url'] ?? null,
            (int) ($payload['is_available'] ?? 1),
            $payload['spice_level'] ?? 'none',
            (int) ($payload['prep_minutes'] ?? 10),
        ]);
    }

    public function update(int $id, array $payload): ?array
    {
        return $this->one('updateMenuItem', [
            $id,
            (int) $payload['category_id'],
            $payload['name'],
            $payload['description'] ?? null,
            (float) $payload['price'],
            $payload['image_url'] ?? null,
            (int) ($payload['is_available'] ?? 1),
            $payload['spice_level'] ?? 'none',
            (int) ($payload['prep_minutes'] ?? 10),
        ]);
    }

    public function delete(int $id): bool
    {
        return $this->affectedRows('deleteMenuItem', [$id]) > 0;
    }
}
