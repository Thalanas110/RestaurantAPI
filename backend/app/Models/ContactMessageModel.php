<?php

declare(strict_types=1);

namespace App\Models;

final class ContactMessageModel extends RoutineModel
{
    public function all(): array
    {
        return $this->list('getContactMessages');
    }

    public function find(int $id): ?array
    {
        return $this->one('getContactMessageById', [$id]);
    }

    public function create(array $payload): ?array
    {
        return $this->one('createContactMessage', [
            $payload['full_name'],
            $payload['email'],
            $payload['phone'] ?? null,
            $payload['subject'],
            $payload['message'],
        ]);
    }

    public function updateStatus(int $id, string $status): ?array
    {
        return $this->one('updateContactMessageStatus', [$id, $status]);
    }

    public function delete(int $id): bool
    {
        return $this->affectedRows('deleteContactMessage', [$id]) > 0;
    }
}
