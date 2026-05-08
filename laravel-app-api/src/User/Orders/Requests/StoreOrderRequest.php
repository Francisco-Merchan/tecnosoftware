<?php

namespace Src\User\Orders\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rules\Enum;
use Src\User\Orders\Enums\OrderStatusEnum;

class StoreOrderRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'customer_name' => [
                'required',
                'string',
                'max:255',
            ],

            'customer_email' => [
                'required',
                'email',
                'max:255',
            ],

            'status' => [
                'required',
                new Enum(OrderStatusEnum::class),
            ],

            'total' => [
                'required',
                'numeric',
                'min:0',
            ],
        ];
    }
}