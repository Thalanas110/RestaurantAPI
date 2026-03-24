<?php

declare(strict_types=1);

namespace App\Core;

abstract class Controller
{
    protected function ok(mixed $data = null, int $status = 200, string $message = 'OK'): array
    {
        return [
            'status' => $status,
            'data' => [
                'success' => true,
                'message' => $message,
                'data' => $data,
            ],
        ];
    }

    protected function requireFields(array $payload, array $fields): void
    {
        foreach ($fields as $field) {
            if (!array_key_exists($field, $payload) || $payload[$field] === null || $payload[$field] === '') {
                throw new ApiException(sprintf('Field "%s" is required.', $field), 422);
            }
        }
    }

    protected function toInt(mixed $value, string $fieldName): int
    {
        if (filter_var($value, FILTER_VALIDATE_INT) === false) {
            throw new ApiException(sprintf('Field "%s" must be a valid integer.', $fieldName), 422);
        }

        return (int) $value;
    }

    protected function toNullableInt(mixed $value, string $fieldName): ?int
    {
        if ($value === null || $value === '') {
            return null;
        }

        return $this->toInt($value, $fieldName);
    }

    protected function toBool(mixed $value, bool $default = false): bool
    {
        if ($value === null || $value === '') {
            return $default;
        }

        if (is_bool($value)) {
            return $value;
        }

        $parsed = filter_var($value, FILTER_VALIDATE_BOOLEAN, FILTER_NULL_ON_FAILURE);
        if ($parsed === null) {
            throw new ApiException('Invalid boolean value.', 422);
        }

        return $parsed;
    }

    protected function toStringOrNull(mixed $value): ?string
    {
        if ($value === null) {
            return null;
        }

        $stringValue = trim((string) $value);
        return $stringValue === '' ? null : $stringValue;
    }
}
