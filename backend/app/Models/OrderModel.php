<?php

declare(strict_types=1);

namespace App\Models;

final class OrderModel extends RoutineModel
{
    public function all(?string $status = null): array
    {
        return $this->list('getOrders', [$status]);
    }

    public function find(int $id): ?array
    {
        return $this->one('getOrderById', [$id]);
    }

    public function items(int $orderId): array
    {
        return $this->list('getOrderItemsByOrderId', [$orderId]);
    }

    public function createHeader(?int $customerId, ?int $reservationId, string $orderType, ?string $notes): ?array
    {
        return $this->one('createOrder', [
            $customerId,
            $reservationId,
            $orderType,
            $notes,
        ]);
    }

    public function addItem(int $orderId, int $menuItemId, int $quantity, ?string $specialNote): ?array
    {
        return $this->one('addOrderItem', [
            $orderId,
            $menuItemId,
            $quantity,
            $specialNote,
        ]);
    }

    public function recalculateTotals(int $orderId, float $taxRate): ?array
    {
        return $this->one('recalculateOrderTotals', [$orderId, $taxRate]);
    }

    public function updateStatus(int $orderId, string $status): ?array
    {
        return $this->one('updateOrderStatus', [$orderId, $status]);
    }

    public function delete(int $orderId): bool
    {
        return $this->affectedRows('deleteOrder', [$orderId]) > 0;
    }
}
