<?php

namespace Src\User\Orders\Controllers;

use App\Http\Controllers\Controller;
use Src\User\Orders\Services\OrderService;
use Src\User\Orders\Requests\StoreOrderRequest;
use Src\User\Orders\Requests\UpdateOrderRequest;
use Src\User\Orders\Responses\OrderResponse;

class OrderController extends Controller
{
    public function __construct(
        private OrderService $service
    ) {
    }

    public function index()
    {
        return OrderResponse::collection(
            $this->service->getAll()
        );
    }

    public function show(int $id)
    {
        return new OrderResponse(
            $this->service->getById($id)
        );
    }

    public function store(StoreOrderRequest $request)
    {
        $order = $this->service->create(
            $request->validated()
        );

        return response()->json([
            'message' => 'Orden creada exitosamente',
            'data' => new OrderResponse($order),
        ], 201);
    }
}