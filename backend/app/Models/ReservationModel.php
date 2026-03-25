<?php

declare(strict_types=1);

namespace App\Models;

final class ReservationModel extends RoutineModel
{
    public function all(?string $status = null): array
    {
        return $this->list('getReservations', [$status]);
    }

    public function find(int $id): ?array
    {
        return $this->one('getReservationById', [$id]);
    }

    public function create(array $payload): ?array
    {
        return $this->one('createReservation', [
            $payload['customer_id'] ?? null,
            $payload['guest_name'],
            $payload['guest_email'],
            $payload['guest_phone'],
            (int) $payload['party_size'],
            $payload['reservation_datetime'],
            $payload['special_request'] ?? null,
        ]);
    }

    public function updateStatus(int $id, string $status, ?int $tableId): ?array
    {
        return $this->one('updateReservationStatus', [$id, $status, $tableId]);
    }

    public function delete(int $id): bool
    {
        return $this->affectedRows('deleteReservation', [$id]) > 0;
    }
}
