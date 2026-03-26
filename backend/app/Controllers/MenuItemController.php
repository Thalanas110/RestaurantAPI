<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Core\ApiException;
use App\Core\Controller;
use App\Core\Request;
use App\Models\MenuItemModel;

final class MenuItemController extends Controller
{
    private MenuItemModel $items;

    public function __construct()
    {
        $this->items = new MenuItemModel();
    }

    public function index(Request $request, array $params = []): array
    {
        $categoryId = $this->toNullableInt($request->query('category_id'), 'category_id');
        $onlyAvailable = $this->toBool($request->query('only_available'), false);

        return $this->ok($this->items->all($categoryId, $onlyAvailable));
    }

    public function show(Request $request, array $params = []): array
    {
        $id = $this->toInt($params['id'] ?? null, 'id');
        $row = $this->items->find($id);

        if ($row === null) {
            throw new ApiException('Menu item not found.', 404);
        }

        return $this->ok($row);
    }

    public function store(Request $request, array $params = []): array
    {
        $payload = $request->body();
        $this->requireFields($payload, ['category_id', 'name', 'price']);

        $created = $this->items->create($payload);
        return $this->ok($created, 201, 'Menu item created.');
    }

    public function update(Request $request, array $params = []): array
    {
        $id = $this->toInt($params['id'] ?? null, 'id');
        $payload = $request->body();
        $this->requireFields($payload, ['category_id', 'name', 'price']);

        $updated = $this->items->update($id, $payload);
        if ($updated === null) {
            throw new ApiException('Menu item not found.', 404);
        }

        return $this->ok($updated, 200, 'Menu item updated.');
    }

    public function destroy(Request $request, array $params = []): array
    {
        $id = $this->toInt($params['id'] ?? null, 'id');
        if (!$this->items->delete($id)) {
            throw new ApiException('Menu item not found.', 404);
        }

        return $this->ok(null, 200, 'Menu item deleted.');
    }
}
