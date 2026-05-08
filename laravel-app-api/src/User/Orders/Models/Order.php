<?php

namespace Src\User\Orders\Models;

use Illuminate\Database\Eloquent\Model;
use Src\User\Orders\Enums\OrderStatusEnum;

class Order extends Model
{
    protected $table = 'orders';

    protected $fillable = [
        'customer_name',
        'customer_email',
        'status',
        'total',
    ];

    protected $casts = [
        'status' => OrderStatusEnum::class,
        'total' => 'decimal:2',
    ];
}