<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Core\ApiException;
use App\Core\Controller;
use App\Core\Request;
use App\Models\TestimonialModel;

final class TestimonialController extends Controller
{
    private TestimonialModel $testimonials;

    public function __construct()
    {
        $this->testimonials = new TestimonialModel();
    }

    public function index(Request $request, array $params = []): array
    {
        $onlyApproved = $this->toBool($request->query('only_approved'), false);
        return $this->ok($this->testimonials->all($onlyApproved));
    }

    public function show(Request $request, array $params = []): array
    {
        $id = $this->toInt($params['id'] ?? null, 'id');
        $row = $this->testimonials->find($id);

        if ($row === null) {
            throw new ApiException('Testimonial not found.', 404);
        }

        return $this->ok($row);
    }

    public function store(Request $request, array $params = []): array
    {
        $payload = $request->body();
        $this->requireFields($payload, ['customer_name', 'rating', 'message']);

        $rating = $this->toInt($payload['rating'], 'rating');
        if ($rating < 1 || $rating > 5) {
            throw new ApiException('Rating must be between 1 and 5.', 422);
        }

        $created = $this->testimonials->create($payload);
        return $this->ok($created, 201, 'Testimonial created.');
    }

    public function update(Request $request, array $params = []): array
    {
        $id = $this->toInt($params['id'] ?? null, 'id');
        $payload = $request->body();
        $this->requireFields($payload, ['customer_name', 'rating', 'message']);

        $rating = $this->toInt($payload['rating'], 'rating');
        if ($rating < 1 || $rating > 5) {
            throw new ApiException('Rating must be between 1 and 5.', 422);
        }

        $updated = $this->testimonials->update($id, $payload);
        if ($updated === null) {
            throw new ApiException('Testimonial not found.', 404);
        }

        return $this->ok($updated, 200, 'Testimonial updated.');
    }

    public function destroy(Request $request, array $params = []): array
    {
        $id = $this->toInt($params['id'] ?? null, 'id');
        if (!$this->testimonials->delete($id)) {
            throw new ApiException('Testimonial not found.', 404);
        }

        return $this->ok(null, 200, 'Testimonial deleted.');
    }
}
