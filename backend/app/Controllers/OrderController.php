<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Core\ApiException;
use App\Core\Controller;
use App\Core\Request;
use App\Models\OrderModel;
use App\Services\OrderService;

final class OrderController extends Controller
{
    private OrderModel $orders;

    private OrderService $orderService;

    public function __construct()
    {
        $this->orders = new OrderModel();
        $this->orderService = new OrderService();
    }

    public function index(Request $request, array $params = []): array
    {
        $status = $this->toStringOrNull($request->query('status'));
        return $this->ok($this->orders->all($status));
    }

    public function show(Request $request, array $params = []): array
    {
        $id = $this->toInt($params['id'] ?? null, 'id');
        $row = $this->orders->find($id);
        if ($row === null) {
            throw new ApiException('Order not found.', 404);
        }

        $row['items'] = $this->orders->items($id);
        return $this->ok($row);
    }

    public function store(Request $request, array $params = []): array
    {
        $payload = $request->body();
        $created = $this->orderService->createOrder($payload);
        return $this->ok($created, 201, 'Order created.');
    }

    public function updateStatus(Request $request, array $params = []): array
    {
        $id = $this->toInt($params['id'] ?? null, 'id');
        $payload = $request->body();
        $this->requireFields($payload, ['status']);

        $status = (string) $payload['status'];
        if (!in_array($status, ['pending', 'preparing', 'ready', 'served', 'completed', 'cancelled'], true)) {
            throw new ApiException('Invalid order status.', 422);
        }

        $updated = $this->orders->updateStatus($id, $status);
        if ($updated === null) {
            throw new ApiException('Order not found.', 404);
        }

        return $this->ok($updated, 200, 'Order status updated.');
    }

    public function destroy(Request $request, array $params = []): array
    {
        $id = $this->toInt($params['id'] ?? null, 'id');
        if (!$this->orders->delete($id)) {
            throw new ApiException('Order not found.', 404);
        }

        return $this->ok(null, 200, 'Order deleted.');
    }
}
