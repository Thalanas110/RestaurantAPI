<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Core\ApiException;
use App\Core\Controller;
use App\Core\Request;
use App\Models\TeamMemberModel;

final class TeamMemberController extends Controller
{
    private TeamMemberModel $team;

    public function __construct()
    {
        $this->team = new TeamMemberModel();
    }

    public function index(Request $request, array $params = []): array
    {
        $onlyActive = $this->toBool($request->query('only_active'), false);
        return $this->ok($this->team->all($onlyActive));
    }

    public function show(Request $request, array $params = []): array
    {
        $id = $this->toInt($params['id'] ?? null, 'id');
        $member = $this->team->find($id);

        if ($member === null) {
            throw new ApiException('Team member not found.', 404);
        }

        return $this->ok($member);
    }

    public function store(Request $request, array $params = []): array
    {
        $payload = $request->body();
        $this->requireFields($payload, ['full_name', 'role_title']);

        $created = $this->team->create($payload);
        return $this->ok($created, 201, 'Team member created.');
    }

    public function update(Request $request, array $params = []): array
    {
        $id = $this->toInt($params['id'] ?? null, 'id');
        $payload = $request->body();
        $this->requireFields($payload, ['full_name', 'role_title']);

        $updated = $this->team->update($id, $payload);
        if ($updated === null) {
            throw new ApiException('Team member not found.', 404);
        }

        return $this->ok($updated, 200, 'Team member updated.');
    }

    public function destroy(Request $request, array $params = []): array
    {
        $id = $this->toInt($params['id'] ?? null, 'id');
        if (!$this->team->delete($id)) {
            throw new ApiException('Team member not found.', 404);
        }

        return $this->ok(null, 200, 'Team member deleted.');
    }
}
