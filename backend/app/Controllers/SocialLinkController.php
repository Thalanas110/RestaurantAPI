<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Core\ApiException;
use App\Core\Controller;
use App\Core\Request;
use App\Models\SocialLinkModel;

final class SocialLinkController extends Controller
{
    private SocialLinkModel $links;

    public function __construct()
    {
        $this->links = new SocialLinkModel();
    }

    public function index(Request $request, array $params = []): array
    {
        $onlyActive = $this->toBool($request->query('only_active'), false);
        return $this->ok($this->links->all($onlyActive));
    }

    public function show(Request $request, array $params = []): array
    {
        $id = $this->toInt($params['id'] ?? null, 'id');
        $row = $this->links->find($id);
        if ($row === null) {
            throw new ApiException('Social link not found.', 404);
        }

        return $this->ok($row);
    }

    public function store(Request $request, array $params = []): array
    {
        $payload = $request->body();
        $this->requireFields($payload, ['platform', 'url']);

        $created = $this->links->create($payload);
        return $this->ok($created, 201, 'Social link created.');
    }

    public function update(Request $request, array $params = []): array
    {
        $id = $this->toInt($params['id'] ?? null, 'id');
        $payload = $request->body();
        $this->requireFields($payload, ['platform', 'url']);

        $updated = $this->links->update($id, $payload);
        if ($updated === null) {
            throw new ApiException('Social link not found.', 404);
        }

        return $this->ok($updated, 200, 'Social link updated.');
    }

    public function destroy(Request $request, array $params = []): array
    {
        $id = $this->toInt($params['id'] ?? null, 'id');
        if (!$this->links->delete($id)) {
            throw new ApiException('Social link not found.', 404);
        }

        return $this->ok(null, 200, 'Social link deleted.');
    }
}
