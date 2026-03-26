<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Core\ApiException;
use App\Core\Controller;
use App\Core\Request;
use App\Models\ContactMessageModel;

final class ContactMessageController extends Controller
{
    private ContactMessageModel $messages;

    public function __construct()
    {
        $this->messages = new ContactMessageModel();
    }

    public function index(Request $request, array $params = []): array
    {
        return $this->ok($this->messages->all());
    }

    public function show(Request $request, array $params = []): array
    {
        $id = $this->toInt($params['id'] ?? null, 'id');
        $row = $this->messages->find($id);
        if ($row === null) {
            throw new ApiException('Contact message not found.', 404);
        }

        return $this->ok($row);
    }

    public function store(Request $request, array $params = []): array
    {
        $payload = $request->body();
        $this->requireFields($payload, ['full_name', 'email', 'subject', 'message']);

        $created = $this->messages->create($payload);
        return $this->ok($created, 201, 'Contact message created.');
    }

    public function updateStatus(Request $request, array $params = []): array
    {
        $id = $this->toInt($params['id'] ?? null, 'id');
        $payload = $request->body();
        $this->requireFields($payload, ['status']);

        $status = (string) $payload['status'];
        if (!in_array($status, ['new', 'read', 'closed'], true)) {
            throw new ApiException('Status must be one of: new, read, closed.', 422);
        }

        $updated = $this->messages->updateStatus($id, $status);
        if ($updated === null) {
            throw new ApiException('Contact message not found.', 404);
        }

        return $this->ok($updated, 200, 'Contact message status updated.');
    }

    public function destroy(Request $request, array $params = []): array
    {
        $id = $this->toInt($params['id'] ?? null, 'id');
        if (!$this->messages->delete($id)) {
            throw new ApiException('Contact message not found.', 404);
        }

        return $this->ok(null, 200, 'Contact message deleted.');
    }
}
