<?php

namespace Src\User\Orders\Responses;

use Illuminate\Http\Resources\Json\JsonResource;

class OrderResponse extends JsonResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->id,
            'customer_name' => $this->customer_name,
            'customer_email' => $this->customer_email,
            'status' => $this->status->value,
            'total' => $this->total,
            'created_at' => $this->created_at,
        ];
    }
}