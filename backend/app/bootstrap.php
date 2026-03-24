<?php

declare(strict_types=1);

use App\Core\Application;
use App\Core\Config;
use App\Core\Env;
use App\Core\Router;

$rootPath = dirname(__DIR__);
Env::load($rootPath);

Config::set('app', require __DIR__ . '/Config/app.php');
Config::set('database', require __DIR__ . '/Config/database.php');

$router = new Router();

$routeLoader = require $rootPath . '/routes/api.php';
$routeLoader($router);

return new Application($router);
