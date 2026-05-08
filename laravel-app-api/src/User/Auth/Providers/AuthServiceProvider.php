<?php

namespace Src\User\Auth\Providers;

use Illuminate\Support\ServiceProvider;
use Src\User\Auth\Repositories\Contracts\AuthRepositoryInterface;
use Src\User\Auth\Repositories\EloquentAuthRepository;
use Illuminate\Support\Facades\Route;

class AuthServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->app->bind(
            AuthRepositoryInterface::class,
            EloquentAuthRepository::class
        );
    }

    public function boot(): void
    {
        Route::prefix('api/v1')
          ->group(
              base_path('src/User/Auth/Routes/api.php')
          );
    }
}