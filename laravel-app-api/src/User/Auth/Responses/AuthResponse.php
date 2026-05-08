<?php

namespace Src\User\Auth\Responses;

use Illuminate\Http\Resources\Json\JsonResource;

class AuthResponse extends JsonResource
{
    public function toArray($request): array
    {
        return [
            'user' => new UserResponse(
                $this['user']
            ),

            'token' => $this['token'],

            'token_type' => 'bearer',

        ];
    }
}