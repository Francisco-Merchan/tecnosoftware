<?php

namespace Src\User\Orders\Repositories;

use Src\User\Orders\Models\Order;
use Src\User\Orders\Repositories\Contracts\OrderRepositoryInterface;

class EloquentOrderRepository implements OrderRepositoryInterface
{
    public function getAll()
    {
        return Order::select('id', 'customer_name', 'customer_email', 'status', 'total')
                    ->where('customer_name', auth()->user()->name)
                    ->latest()
                    ->get();
    }

    public function findById(int $id)
    {
        return Order::findOrFail($id);
    }

    public function create(array $data)
    {
        return Order::create($data);
    }
}