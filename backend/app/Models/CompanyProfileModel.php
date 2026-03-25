<?php

declare(strict_types=1);

namespace App\Models;

final class CompanyProfileModel extends RoutineModel
{
    public function get(): ?array
    {
        return $this->one('getCompanyProfile');
    }

    public function upsert(array $payload): ?array
    {
        return $this->one('upsertCompanyProfile', [
            $payload['business_name'],
            $payload['mission'],
            $payload['vision'],
            $payload['about_text'],
            $payload['phone'],
            $payload['email'],
            $payload['address_line'],
            $payload['google_map_embed_url'],
            $payload['opening_hours_json'] ?? null,
        ]);
    }
}
