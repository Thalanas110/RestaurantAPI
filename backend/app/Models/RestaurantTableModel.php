<?php

declare(strict_types=1);

namespace App\Models;

final class RestaurantTableModel extends RoutineModel
{
    public function all(bool $onlyActive = false): array
    {
        return $this->list('getRestaurantTables', [$onlyActive ? 1 : 0]);
    }

    public function find(int $id): ?array
    {
        return $this->one('getRestaurantTableById', [$id]);
    }

    public function create(array $payload): ?array
    {
        return $this->one('createRestaurantTable', [
            $payload['table_code'],
            (int) $payload['capacity'],
            $payload['location_note'] ?? null,
            (int) ($payload['is_active'] ?? 1),
        ]);
    }

    public function update(int $id, array $payload): ?array
    {
        return $this->one('updateRestaurantTable', [
            $id,
            $payload['table_code'],
            (int) $payload['capacity'],
            $payload['location_note'] ?? null,
            (int) ($payload['is_active'] ?? 1),
        ]);
    }

    public function delete(int $id): bool
    {
        return $this->affectedRows('deleteRestaurantTable', [$id]) > 0;
    }
}
