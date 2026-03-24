<?php

declare(strict_types=1);

namespace App\Core;

use PDO;
use PDOException;
use Throwable;

final class Database
{
    private static ?self $instance = null;

    private PDO $pdo;

    private function __construct()
    {
        $config = Config::get('database', []);
        $host = $config['host'] ?? '127.0.0.1';
        $port = (int) ($config['port'] ?? 3306);
        $name = $config['name'] ?? 'restaurant_api';
        $charset = $config['charset'] ?? 'utf8mb4';
        $user = $config['user'] ?? 'root';
        $pass = $config['pass'] ?? '';

        $dsn = sprintf('mysql:host=%s;port=%d;dbname=%s;charset=%s', $host, $port, $name, $charset);

        $this->pdo = new PDO($dsn, $user, $pass, [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]);
    }

    public static function instance(): self
    {
        if (self::$instance === null) {
            self::$instance = new self();
        }

        return self::$instance;
    }

    public function call(string $procedureName, array $params = []): array
    {
        if (!preg_match('/^[a-zA-Z0-9_]+$/', $procedureName)) {
            throw new ApiException('Invalid procedure name.', 500);
        }

        $placeholderSegment = '';
        if (count($params) > 0) {
            $placeholderSegment = implode(', ', array_fill(0, count($params), '?'));
        }

        $sql = sprintf('CALL %s(%s)', $procedureName, $placeholderSegment);

        try {
            $statement = $this->pdo->prepare($sql);
            foreach (array_values($params) as $index => $value) {
                $statement->bindValue($index + 1, $value);
            }

            $statement->execute();
            $rows = $statement->fetchAll();

            while ($statement->nextRowset()) {
                // Consume all pending rowsets from stored procedures.
            }

            $statement->closeCursor();
            return $rows;
        } catch (PDOException $exception) {
            throw new ApiException('Database routine call failed: ' . $exception->getMessage(), 500);
        }
    }

    public function transaction(callable $callback): mixed
    {
        try {
            if (!$this->pdo->inTransaction()) {
                $this->pdo->beginTransaction();
            }

            $result = $callback();
            $this->pdo->commit();
            return $result;
        } catch (Throwable $exception) {
            if ($this->pdo->inTransaction()) {
                $this->pdo->rollBack();
            }

            if ($exception instanceof ApiException) {
                throw $exception;
            }

            throw new ApiException('Database transaction failed: ' . $exception->getMessage(), 500);
        }
    }
}
