<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Core\ApiException;
use App\Core\Controller;
use App\Core\Request;
use App\Models\RestaurantTableModel;

final class RestaurantTableController extends Controller
{
    private RestaurantTableModel $tables;

    public function __construct()
    {
        $this->tables = new RestaurantTableModel();
    }

    public function index(Request $request, array $params = []): array
    {
        $onlyActive = $this->toBool($request->query('only_active'), false);
        return $this->ok($this->tables->all($onlyActive));
    }

    public function show(Request $request, array $params = []): array
    {
        $id = $this->toInt($params['id'] ?? null, 'id');
        $row = $this->tables->find($id);
        if ($row === null) {
            throw new ApiException('Restaurant table not found.', 404);
        }

        return $this->ok($row);
    }

    public function store(Request $request, array $params = []): array
    {
        $payload = $request->body();
        $this->requireFields($payload, ['table_code', 'capacity']);

        $created = $this->tables->create($payload);
        return $this->ok($created, 201, 'Restaurant table created.');
    }

    public function update(Request $request, array $params = []): array
    {
        $id = $this->toInt($params['id'] ?? null, 'id');
        $payload = $request->body();
        $this->requireFields($payload, ['table_code', 'capacity']);

        $updated = $this->tables->update($id, $payload);
        if ($updated === null) {
            throw new ApiException('Restaurant table not found.', 404);
        }

        return $this->ok($updated, 200, 'Restaurant table updated.');
    }

    public function destroy(Request $request, array $params = []): array
    {
        $id = $this->toInt($params['id'] ?? null, 'id');
        if (!$this->tables->delete($id)) {
            throw new ApiException('Restaurant table not found.', 404);
        }

        return $this->ok(null, 200, 'Restaurant table deleted.');
    }
}
