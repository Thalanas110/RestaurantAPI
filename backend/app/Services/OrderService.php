<?php

declare(strict_types=1);

namespace App\Services;

use App\Core\ApiException;
use App\Core\Database;
use App\Models\OrderModel;

final class OrderService
{
    private OrderModel $orders;

    private Database $db;

    public function __construct()
    {
        $this->orders = new OrderModel();
        $this->db = Database::instance();
    }

    public function createOrder(array $payload): array
    {
        $items = $payload['items'] ?? null;
        if (!is_array($items) || count($items) === 0) {
            throw new ApiException('Order items are required.', 422);
        }

        $taxRate = isset($payload['tax_rate']) ? (float) $payload['tax_rate'] : 0.12;

        return $this->db->transaction(function () use ($payload, $items, $taxRate): array {
            $order = $this->orders->createHeader(
                isset($payload['customer_id']) ? (int) $payload['customer_id'] : null,
                isset($payload['reservation_id']) ? (int) $payload['reservation_id'] : null,
                (string) ($payload['order_type'] ?? 'dine_in'),
                isset($payload['notes']) ? (string) $payload['notes'] : null
            );

            if ($order === null || !isset($order['id'])) {
                throw new ApiException('Failed to create order header.', 500);
            }

            $orderId = (int) $order['id'];

            foreach ($items as $item) {
                if (!isset($item['menu_item_id'], $item['quantity'])) {
                    throw new ApiException('Each item needs menu_item_id and quantity.', 422);
                }

                $this->orders->addItem(
                    $orderId,
                    (int) $item['menu_item_id'],
                    (int) $item['quantity'],
                    isset($item['special_note']) ? (string) $item['special_note'] : null
                );
            }

            $this->orders->recalculateTotals($orderId, $taxRate);

            $freshOrder = $this->orders->find($orderId);
            if ($freshOrder === null) {
                throw new ApiException('Unable to reload created order.', 500);
            }

            $freshOrder['items'] = $this->orders->items($orderId);
            return $freshOrder;
        });
    }
}
