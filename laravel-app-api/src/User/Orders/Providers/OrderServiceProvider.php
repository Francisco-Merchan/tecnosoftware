<?php

namespace Src\User\Orders\Providers;

use Illuminate\Support\ServiceProvider;
use Src\User\Orders\Repositories\Contracts\OrderRepositoryInterface;
use Src\User\Orders\Repositories\EloquentOrderRepository;
use Illuminate\Support\Facades\Route;

class OrderServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->app->bind(
            OrderRepositoryInterface::class,
            EloquentOrderRepository::class
        );
    }

    public function boot(): void
    {
        Route::prefix('api/v1')
            ->group(
                base_path('src/User/Orders/Routes/api.php')
            );
    }
}