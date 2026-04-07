<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Core\Request;
use App\Models\AdminDashboardModel;

final class AdminDashboardController extends AdminBaseController
{
    private AdminDashboardModel $dashboard;

    public function __construct()
    {
        parent::__construct();
        $this->dashboard = new AdminDashboardModel();
    }

    public function summary(Request $request, array $params = []): array
    {
        $this->requireAdmin($request);
        return $this->ok($this->dashboard->summary());
    }

    public function recentOrders(Request $request, array $params = []): array
    {
        $this->requireAdmin($request);
        $limit = $this->resolveLimit($request);
        return $this->ok($this->dashboard->recentOrders($limit));
    }

    public function recentReservations(Request $request, array $params = []): array
    {
        $this->requireAdmin($request);
        $limit = $this->resolveLimit($request);
        return $this->ok($this->dashboard->recentReservations($limit));
    }

    public function recentContactMessages(Request $request, array $params = []): array
    {
        $this->requireAdmin($request);
        $limit = $this->resolveLimit($request);
        return $this->ok($this->dashboard->recentContactMessages($limit));
    }

    private function resolveLimit(Request $request): int
    {
        $raw = $request->query('limit', 10);
        if (filter_var($raw, FILTER_VALIDATE_INT) === false) {
            return 10;
        }

        $limit = (int) $raw;
        if ($limit < 1) {
            return 1;
        }

        return min($limit, 100);
    }
}
