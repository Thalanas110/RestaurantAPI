<?php

declare(strict_types=1);

namespace App\Models;

final class TestimonialModel extends RoutineModel
{
    public function all(bool $onlyApproved = false): array
    {
        return $this->list('getTestimonials', [$onlyApproved ? 1 : 0]);
    }

    public function find(int $id): ?array
    {
        return $this->one('getTestimonialById', [$id]);
    }

    public function create(array $payload): ?array
    {
        return $this->one('createTestimonial', [
            $payload['customer_name'],
            $payload['customer_title'] ?? null,
            (int) $payload['rating'],
            $payload['message'],
            (int) ($payload['is_featured'] ?? 1),
            (int) ($payload['is_approved'] ?? 0),
        ]);
    }

    public function update(int $id, array $payload): ?array
    {
        return $this->one('updateTestimonial', [
            $id,
            $payload['customer_name'],
            $payload['customer_title'] ?? null,
            (int) $payload['rating'],
            $payload['message'],
            (int) ($payload['is_featured'] ?? 1),
            (int) ($payload['is_approved'] ?? 0),
        ]);
    }

    public function delete(int $id): bool
    {
        return $this->affectedRows('deleteTestimonial', [$id]) > 0;
    }
}
