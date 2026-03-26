<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Core\ApiException;
use App\Core\Controller;
use App\Core\Request;
use App\Models\ReservationModel;

final class ReservationController extends Controller
{
    private ReservationModel $reservations;

    public function __construct()
    {
        $this->reservations = new ReservationModel();
    }

    public function index(Request $request, array $params = []): array
    {
        $status = $this->toStringOrNull($request->query('status'));
        return $this->ok($this->reservations->all($status));
    }

    public function show(Request $request, array $params = []): array
    {
        $id = $this->toInt($params['id'] ?? null, 'id');
        $row = $this->reservations->find($id);
        if ($row === null) {
            throw new ApiException('Reservation not found.', 404);
        }

        return $this->ok($row);
    }

    public function store(Request $request, array $params = []): array
    {
        $payload = $request->body();
        $this->requireFields($payload, [
            'guest_name',
            'guest_email',
            'guest_phone',
            'party_size',
            'reservation_datetime',
        ]);

        $created = $this->reservations->create($payload);
        return $this->ok($created, 201, 'Reservation created.');
    }

    public function updateStatus(Request $request, array $params = []): array
    {
        $id = $this->toInt($params['id'] ?? null, 'id');
        $payload = $request->body();
        $this->requireFields($payload, ['status']);

        $status = (string) $payload['status'];
        if (!in_array($status, ['pending', 'confirmed', 'seated', 'completed', 'cancelled'], true)) {
            throw new ApiException('Invalid reservation status.', 422);
        }

        $tableId = $this->toNullableInt($payload['table_id'] ?? null, 'table_id');
        $updated = $this->reservations->updateStatus($id, $status, $tableId);

        if ($updated === null) {
            throw new ApiException('Reservation not found.', 404);
        }

        return $this->ok($updated, 200, 'Reservation status updated.');
    }

    public function destroy(Request $request, array $params = []): array
    {
        $id = $this->toInt($params['id'] ?? null, 'id');
        if (!$this->reservations->delete($id)) {
            throw new ApiException('Reservation not found.', 404);
        }

        return $this->ok(null, 200, 'Reservation deleted.');
    }
}
