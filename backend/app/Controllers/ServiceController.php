<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Core\ApiException;
use App\Core\Controller;
use App\Core\Request;
use App\Models\ServiceModel;

final class ServiceController extends Controller
{
    private ServiceModel $services;

    public function __construct()
    {
        $this->services = new ServiceModel();
    }

    public function index(Request $request, array $params = []): array
    {
        $onlyActive = $this->toBool($request->query('only_active'), false);
        return $this->ok($this->services->all($onlyActive));
    }

    public function show(Request $request, array $params = []): array
    {
        $id = $this->toInt($params['id'] ?? null, 'id');
        $service = $this->services->find($id);

        if ($service === null) {
            throw new ApiException('Service not found.', 404);
        }

        return $this->ok($service);
    }

    public function store(Request $request, array $params = []): array
    {
        $payload = $request->body();
        $this->requireFields($payload, ['title', 'description']);

        $created = $this->services->create($payload);
        return $this->ok($created, 201, 'Service created.');
    }

    public function update(Request $request, array $params = []): array
    {
        $id = $this->toInt($params['id'] ?? null, 'id');
        $payload = $request->body();
        $this->requireFields($payload, ['title', 'description']);

        $updated = $this->services->update($id, $payload);
        if ($updated === null) {
            throw new ApiException('Service not found.', 404);
        }

        return $this->ok($updated, 200, 'Service updated.');
    }

    public function destroy(Request $request, array $params = []): array
    {
        $id = $this->toInt($params['id'] ?? null, 'id');
        if (!$this->services->delete($id)) {
            throw new ApiException('Service not found.', 404);
        }

        return $this->ok(null, 200, 'Service deleted.');
    }
}
