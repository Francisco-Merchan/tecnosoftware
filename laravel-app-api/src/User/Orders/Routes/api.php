<?php

use Illuminate\Support\Facades\Route;
use Src\User\Orders\Controllers\OrderController;

Route::prefix('/user')->middleware(['auth:api'])->group(function () {

        Route::apiResource('/orders', OrderController::class)
                ->only(['index','show','store',]);

});