<?php

declare(strict_types=1);

namespace App\Models;

final class MenuCategoryModel extends RoutineModel
{
    public function all(bool $onlyActive = false): array
    {
        return $this->list('getMenuCategories', [$onlyActive ? 1 : 0]);
    }

    public function find(int $id): ?array
    {
        return $this->one('getMenuCategoryById', [$id]);
    }

    public function create(array $payload): ?array
    {
        return $this->one('createMenuCategory', [
            $payload['name'],
            $payload['description'] ?? null,
            (int) ($payload['is_active'] ?? 1),
            (int) ($payload['display_order'] ?? 0),
        ]);
    }

    public function update(int $id, array $payload): ?array
    {
        return $this->one('updateMenuCategory', [
            $id,
            $payload['name'],
            $payload['description'] ?? null,
            (int) ($payload['is_active'] ?? 1),
            (int) ($payload['display_order'] ?? 0),
        ]);
    }

    public function delete(int $id): bool
    {
        return $this->affectedRows('deleteMenuCategory', [$id]) > 0;
    }
}
