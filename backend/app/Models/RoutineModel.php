<?php

declare(strict_types=1);

namespace App\Models;

use App\Core\Database;

abstract class RoutineModel
{
    protected Database $db;

    public function __construct()
    {
        $this->db = Database::instance();
    }

    protected function list(string $procedure, array $params = []): array
    {
        return $this->db->call($procedure, $params);
    }

    protected function one(string $procedure, array $params = []): ?array
    {
        $rows = $this->db->call($procedure, $params);
        return $rows[0] ?? null;
    }

    protected function affectedRows(string $procedure, array $params = []): int
    {
        $result = $this->one($procedure, $params);
        return (int) ($result['affected_rows'] ?? 0);
    }
}
