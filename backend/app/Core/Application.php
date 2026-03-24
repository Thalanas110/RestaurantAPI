<?php

declare(strict_types=1);

namespace App\Core;

use Throwable;

final class Application
{
    private Router $router;

    public function __construct(Router $router)
    {
        $this->router = $router;
    }

    public function run(): void
    {
        $request = Request::capture();

        if ($request->method() === 'OPTIONS') {
            Response::noContent();
            return;
        }

        try {
            $response = $this->router->dispatch($request);
            $statusCode = $response['status'] ?? 200;
            $payload = $response['data'] ?? ['success' => true];
            Response::json($payload, $statusCode);
        } catch (ApiException $exception) {
            Response::json([
                'success' => false,
                'message' => $exception->getMessage(),
            ], $exception->statusCode());
        } catch (Throwable $exception) {
            $isDebug = (bool) (Config::get('app')['debug'] ?? false);

            $payload = [
                'success' => false,
                'message' => 'Unexpected server error.',
            ];

            if ($isDebug) {
                $payload['debug'] = [
                    'error' => $exception->getMessage(),
                    'file' => $exception->getFile(),
                    'line' => $exception->getLine(),
                ];
            }

            Response::json($payload, 500);
        }
    }
}
