<?php

declare(strict_types=1);

use App\Controllers\CompanyProfileController;
use App\Controllers\ContactMessageController;
use App\Controllers\CustomerController;
use App\Controllers\AdminAuthController;
use App\Controllers\AdminDashboardController;
use App\Controllers\HealthController;
use App\Controllers\MenuCategoryController;
use App\Controllers\MenuItemController;
use App\Controllers\OrderController;
use App\Controllers\ReservationController;
use App\Controllers\RestaurantTableController;
use App\Controllers\ServiceController;
use App\Controllers\SocialLinkController;
use App\Controllers\TeamMemberController;
use App\Controllers\TestimonialController;
use App\Core\Router;

return static function (Router $router): void {
    $router->get('/', [HealthController::class, 'index']);
    $router->get('/health', [HealthController::class, 'index']);
    $router->get('/api/health', [HealthController::class, 'index']);
    $router->get('/api/v1/health', [HealthController::class, 'index']);

    $router->post('/api/v1/admin/auth/login', [AdminAuthController::class, 'login']);
    $router->post('/api/v1/admin/auth/logout', [AdminAuthController::class, 'logout']);
    $router->get('/api/v1/admin/auth/me', [AdminAuthController::class, 'me']);
    $router->get('/api/v1/admin/dashboard/summary', [AdminDashboardController::class, 'summary']);
    $router->get('/api/v1/admin/dashboard/recent-orders', [AdminDashboardController::class, 'recentOrders']);
    $router->get('/api/v1/admin/dashboard/recent-reservations', [AdminDashboardController::class, 'recentReservations']);
    $router->get('/api/v1/admin/dashboard/recent-contact-messages', [AdminDashboardController::class, 'recentContactMessages']);

    $router->get('/api/v1/company-profile', [CompanyProfileController::class, 'show']);
    $router->put('/api/v1/company-profile', [CompanyProfileController::class, 'upsert']);

    $router->get('/api/v1/customers', [CustomerController::class, 'index']);
    $router->get('/api/v1/customers/{id}', [CustomerController::class, 'show']);
    $router->post('/api/v1/customers', [CustomerController::class, 'store']);
    $router->put('/api/v1/customers/{id}', [CustomerController::class, 'update']);
    $router->delete('/api/v1/customers/{id}', [CustomerController::class, 'destroy']);

    $router->get('/api/v1/services', [ServiceController::class, 'index']);
    $router->get('/api/v1/services/{id}', [ServiceController::class, 'show']);
    $router->post('/api/v1/services', [ServiceController::class, 'store']);
    $router->put('/api/v1/services/{id}', [ServiceController::class, 'update']);
    $router->delete('/api/v1/services/{id}', [ServiceController::class, 'destroy']);

    $router->get('/api/v1/team-members', [TeamMemberController::class, 'index']);
    $router->get('/api/v1/team-members/{id}', [TeamMemberController::class, 'show']);
    $router->post('/api/v1/team-members', [TeamMemberController::class, 'store']);
    $router->put('/api/v1/team-members/{id}', [TeamMemberController::class, 'update']);
    $router->delete('/api/v1/team-members/{id}', [TeamMemberController::class, 'destroy']);

    $router->get('/api/v1/testimonials', [TestimonialController::class, 'index']);
    $router->get('/api/v1/testimonials/{id}', [TestimonialController::class, 'show']);
    $router->post('/api/v1/testimonials', [TestimonialController::class, 'store']);
    $router->put('/api/v1/testimonials/{id}', [TestimonialController::class, 'update']);
    $router->delete('/api/v1/testimonials/{id}', [TestimonialController::class, 'destroy']);

    $router->get('/api/v1/contact-messages', [ContactMessageController::class, 'index']);
    $router->get('/api/v1/contact-messages/{id}', [ContactMessageController::class, 'show']);
    $router->post('/api/v1/contact-messages', [ContactMessageController::class, 'store']);
    $router->patch('/api/v1/contact-messages/{id}/status', [ContactMessageController::class, 'updateStatus']);
    $router->delete('/api/v1/contact-messages/{id}', [ContactMessageController::class, 'destroy']);

    $router->get('/api/v1/menu-categories', [MenuCategoryController::class, 'index']);
    $router->get('/api/v1/menu-categories/{id}', [MenuCategoryController::class, 'show']);
    $router->post('/api/v1/menu-categories', [MenuCategoryController::class, 'store']);
    $router->put('/api/v1/menu-categories/{id}', [MenuCategoryController::class, 'update']);
    $router->delete('/api/v1/menu-categories/{id}', [MenuCategoryController::class, 'destroy']);

    $router->get('/api/v1/menu-items', [MenuItemController::class, 'index']);
    $router->get('/api/v1/menu-items/{id}', [MenuItemController::class, 'show']);
    $router->post('/api/v1/menu-items', [MenuItemController::class, 'store']);
    $router->put('/api/v1/menu-items/{id}', [MenuItemController::class, 'update']);
    $router->delete('/api/v1/menu-items/{id}', [MenuItemController::class, 'destroy']);

    $router->get('/api/v1/restaurant-tables', [RestaurantTableController::class, 'index']);
    $router->get('/api/v1/restaurant-tables/{id}', [RestaurantTableController::class, 'show']);
    $router->post('/api/v1/restaurant-tables', [RestaurantTableController::class, 'store']);
    $router->put('/api/v1/restaurant-tables/{id}', [RestaurantTableController::class, 'update']);
    $router->delete('/api/v1/restaurant-tables/{id}', [RestaurantTableController::class, 'destroy']);

    $router->get('/api/v1/reservations', [ReservationController::class, 'index']);
    $router->get('/api/v1/reservations/{id}', [ReservationController::class, 'show']);
    $router->post('/api/v1/reservations', [ReservationController::class, 'store']);
    $router->patch('/api/v1/reservations/{id}/status', [ReservationController::class, 'updateStatus']);
    $router->delete('/api/v1/reservations/{id}', [ReservationController::class, 'destroy']);

    $router->get('/api/v1/orders', [OrderController::class, 'index']);
    $router->get('/api/v1/orders/{id}', [OrderController::class, 'show']);
    $router->post('/api/v1/orders', [OrderController::class, 'store']);
    $router->patch('/api/v1/orders/{id}/status', [OrderController::class, 'updateStatus']);
    $router->delete('/api/v1/orders/{id}', [OrderController::class, 'destroy']);

    $router->get('/api/v1/social-links', [SocialLinkController::class, 'index']);
    $router->get('/api/v1/social-links/{id}', [SocialLinkController::class, 'show']);
    $router->post('/api/v1/social-links', [SocialLinkController::class, 'store']);
    $router->put('/api/v1/social-links/{id}', [SocialLinkController::class, 'update']);
    $router->delete('/api/v1/social-links/{id}', [SocialLinkController::class, 'destroy']);
};
