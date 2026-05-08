<?php

use App\Providers\AppServiceProvider;

return [
    AppServiceProvider::class,

    Src\User\Auth\Providers\AuthServiceProvider::class,
    Src\User\Orders\Providers\OrderServiceProvider::class,
];
