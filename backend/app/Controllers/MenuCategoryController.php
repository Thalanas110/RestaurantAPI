<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Core\ApiException;
use App\Core\Controller;
use App\Core\Request;
use App\Models\MenuCategoryModel;

final class MenuCategoryController extends Controller
{
    private MenuCategoryModel $categories;

    public function __construct()
    {
        $this->categories = new MenuCategoryModel();
    }

    public function index(Request $request, array $params = []): array
    {
        $onlyActive = $this->toBool($request->query('only_active'), false);
        return $this->ok($this->categories->all($onlyActive));
    }

    public function show(Request $request, array $params = []): array
    {
        $id = $this->toInt($params['id'] ?? null, 'id');
        $row = $this->categories->find($id);
        if ($row === null) {
            throw new ApiException('Menu category not found.', 404);
        }

        return $this->ok($row);
    }

    public function store(Request $request, array $params = []): array
    {
        $payload = $request->body();
        $this->requireFields($payload, ['name']);

        $created = $this->categories->create($payload);
        return $this->ok($created, 201, 'Menu category created.');
    }

    public function update(Request $request, array $params = []): array
    {
        $id = $this->toInt($params['id'] ?? null, 'id');
        $payload = $request->body();
        $this->requireFields($payload, ['name']);

        $updated = $this->categories->update($id, $payload);
        if ($updated === null) {
            throw new ApiException('Menu category not found.', 404);
        }

        return $this->ok($updated, 200, 'Menu category updated.');
    }

    public function destroy(Request $request, array $params = []): array
    {
        $id = $this->toInt($params['id'] ?? null, 'id');
        if (!$this->categories->delete($id)) {
            throw new ApiException('Menu category not found.', 404);
        }

        return $this->ok(null, 200, 'Menu category deleted.');
    }
}
