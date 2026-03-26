<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Core\Controller;
use App\Core\Request;
use App\Models\CompanyProfileModel;

final class CompanyProfileController extends Controller
{
    private CompanyProfileModel $company;

    public function __construct()
    {
        $this->company = new CompanyProfileModel();
    }

    public function show(Request $request, array $params = []): array
    {
        return $this->ok($this->company->get());
    }

    public function upsert(Request $request, array $params = []): array
    {
        $payload = $request->body();
        $this->requireFields($payload, [
            'business_name',
            'mission',
            'vision',
            'about_text',
            'phone',
            'email',
            'address_line',
            'google_map_embed_url',
        ]);

        $saved = $this->company->upsert($payload);
        return $this->ok($saved, 200, 'Company profile saved.');
    }
}
