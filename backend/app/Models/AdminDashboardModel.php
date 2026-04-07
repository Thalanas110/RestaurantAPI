<?php

declare(strict_types=1);

namespace App\Models;

final class AdminDashboardModel extends RoutineModel
{
    public function summary(): ?array
    {
        return $this->one('getAdminDashboardSummary');
    }

    public function recentOrders(int $limit): array
    {
        return $this->list('getAdminRecentOrders', [$limit]);
    }

    public function recentReservations(int $limit): array
    {
        return $this->list('getAdminRecentReservations', [$limit]);
    }

    public function recentContactMessages(int $limit): array
    {
        return $this->list('getAdminRecentContactMessages', [$limit]);
    }
}
