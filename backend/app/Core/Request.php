<?php

declare(strict_types=1);

namespace App\Core;

final class Request
{
    private string $method;

    private string $path;

    private array $queryParams;

    private array $body;

    private array $headers;

    public function __construct(string $method, string $path, array $queryParams, array $body = [], array $headers = [])
    {
        $this->method = $method;
        $this->path = $path;
        $this->queryParams = $queryParams;
        $this->body = $body;
        $this->headers = $headers;
    }

    public static function capture(): self
    {
        $method = strtoupper($_SERVER['REQUEST_METHOD'] ?? 'GET');
        $uri = (string) parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH);
        $basePath = Config::get('app')['base_path'] ?? '';

        if ($basePath !== '' && str_starts_with($uri, $basePath)) {
            $uri = substr($uri, strlen($basePath)) ?: '/';
        }

        $path = '/' . trim($uri, '/');
        if ($path === '//') {
            $path = '/';
        }

        $rawBody = file_get_contents('php://input') ?: '';
        $contentType = $_SERVER['CONTENT_TYPE'] ?? '';
        $decodedBody = [];

        if (str_contains($contentType, 'application/json') && $rawBody !== '') {
            $json = json_decode($rawBody, true);
            if (is_array($json)) {
                $decodedBody = $json;
            }
        } elseif (!empty($_POST)) {
            $decodedBody = $_POST;
        }

        $headers = function_exists('getallheaders') ? getallheaders() : [];

        return new self($method, $path, $_GET, $decodedBody, $headers);
    }

    public function method(): string
    {
        return $this->method;
    }

    public function path(): string
    {
        return $this->path;
    }

    public function query(string $key, mixed $default = null): mixed
    {
        return $this->queryParams[$key] ?? $default;
    }

    public function queries(): array
    {
        return $this->queryParams;
    }

    public function body(): array
    {
        return $this->body;
    }

    public function input(string $key, mixed $default = null): mixed
    {
        return $this->body[$key] ?? $default;
    }

    public function setBody(array $body): void
    {
        $this->body = $body;
    }

    public function header(string $key, mixed $default = null): mixed
    {
        foreach ($this->headers as $headerKey => $value) {
            if (strcasecmp($headerKey, $key) === 0) {
                return $value;
            }
        }

        return $default;
    }
}
