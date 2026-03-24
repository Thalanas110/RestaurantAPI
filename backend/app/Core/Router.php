<?php

declare(strict_types=1);

namespace App\Core;

final class Router
{
    /**
     * @var array<string, array<int, array{path: string, regex: string, handler: callable|array}>>
     */
    private array $routes = [];

    public function get(string $path, callable|array $handler): void
    {
        $this->add('GET', $path, $handler);
    }

    public function post(string $path, callable|array $handler): void
    {
        $this->add('POST', $path, $handler);
    }

    public function put(string $path, callable|array $handler): void
    {
        $this->add('PUT', $path, $handler);
    }

    public function patch(string $path, callable|array $handler): void
    {
        $this->add('PATCH', $path, $handler);
    }

    public function delete(string $path, callable|array $handler): void
    {
        $this->add('DELETE', $path, $handler);
    }

    public function add(string $method, string $path, callable|array $handler): void
    {
        $normalizedPath = $this->normalizePath($path);
        $regex = $this->compilePath($normalizedPath);

        $this->routes[strtoupper($method)][] = [
            'path' => $normalizedPath,
            'regex' => $regex,
            'handler' => $handler,
        ];
    }

    public function dispatch(Request $request): array
    {
        $method = strtoupper($request->method());
        $path = $this->normalizePath($request->path());

        foreach ($this->routes[$method] ?? [] as $route) {
            if (!preg_match($route['regex'], $path, $matches)) {
                continue;
            }

            $params = [];
            foreach ($matches as $key => $value) {
                if (is_string($key)) {
                    $params[$key] = $value;
                }
            }

            return $this->invoke($route['handler'], $request, $params);
        }

        throw new ApiException('Route not found.', 404);
    }

    private function invoke(callable|array $handler, Request $request, array $params): array
    {
        if (is_callable($handler)) {
            return $handler($request, $params);
        }

        if (!isset($handler[0], $handler[1]) || !is_string($handler[0]) || !is_string($handler[1])) {
            throw new ApiException('Invalid route handler.', 500);
        }

        $className = $handler[0];
        $methodName = $handler[1];

        if (!class_exists($className)) {
            throw new ApiException('Controller not found: ' . $className, 500);
        }

        $controller = new $className();

        if (!method_exists($controller, $methodName)) {
            throw new ApiException('Controller method not found: ' . $methodName, 500);
        }

        return $controller->{$methodName}($request, $params);
    }

    private function normalizePath(string $path): string
    {
        $normalized = '/' . trim($path, '/');
        return $normalized === '//' ? '/' : $normalized;
    }

    private function compilePath(string $path): string
    {
        $compiled = preg_replace('/\{([a-zA-Z_][a-zA-Z0-9_]*)\}/', '(?P<$1>[^/]+)', $path);
        return '#^' . $compiled . '$#';
    }
}
