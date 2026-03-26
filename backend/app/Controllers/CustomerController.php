<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Core\ApiException;
use App\Core\Controller;
use App\Core\Request;
use App\Models\CustomerModel;

final class CustomerController extends Controller
{
    private CustomerModel $customers;

    public function __construct()
    {
        $this->customers = new CustomerModel();
    }

    public function index(Request $request, array $params = []): array
    {
        return $this->ok($this->customers->all());
    }

    public function show(Request $request, array $params = []): array
    {
        $id = $this->toInt($params['id'] ?? null, 'id');
        $customer = $this->customers->find($id);

        if ($customer === null) {
            throw new ApiException('Customer not found.', 404);
        }

        return $this->ok($customer);
    }

    public function store(Request $request, array $params = []): array
    {
        $payload = $request->body();
        $this->requireFields($payload, ['first_name', 'last_name', 'email']);

        $created = $this->customers->create($payload);
        return $this->ok($created, 201, 'Customer created.');
    }

    public function update(Request $request, array $params = []): array
    {
        $id = $this->toInt($params['id'] ?? null, 'id');
        $payload = $request->body();
        $this->requireFields($payload, ['first_name', 'last_name', 'email']);

        $updated = $this->customers->update($id, $payload);
        if ($updated === null) {
            throw new ApiException('Customer not found.', 404);
        }

        return $this->ok($updated, 200, 'Customer updated.');
    }

    public function destroy(Request $request, array $params = []): array
    {
        $id = $this->toInt($params['id'] ?? null, 'id');
        if (!$this->customers->delete($id)) {
            throw new ApiException('Customer not found.', 404);
        }

        return $this->ok(null, 200, 'Customer deleted.');
    }
}
