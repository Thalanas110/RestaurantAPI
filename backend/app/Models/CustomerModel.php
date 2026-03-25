<?php

declare(strict_types=1);

namespace App\Models;

final class CustomerModel extends RoutineModel
{
    public function all(): array
    {
        return $this->list('getCustomers');
    }

    public function find(int $id): ?array
    {
        return $this->one('getCustomerById', [$id]);
    }

    public function create(array $payload): ?array
    {
        return $this->one('createCustomer', [
            $payload['first_name'],
            $payload['last_name'],
            $payload['email'],
            $payload['phone'] ?? null,
        ]);
    }

    public function update(int $id, array $payload): ?array
    {
        return $this->one('updateCustomer', [
            $id,
            $payload['first_name'],
            $payload['last_name'],
            $payload['email'],
            $payload['phone'] ?? null,
        ]);
    }

    public function delete(int $id): bool
    {
        return $this->affectedRows('deleteCustomer', [$id]) > 0;
    }
}
