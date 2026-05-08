<?php

namespace Src\User\Auth\Services;

use Illuminate\Support\Facades\Hash;
use Src\User\Auth\Repositories\Contracts\AuthRepositoryInterface;

class AuthService
{
    public function __construct(
        private AuthRepositoryInterface $repository
    ) {
    }

    public function register(array $data)
    {
        $data['password'] = Hash::make(
            $data['password']
        );

        $user = $this->repository->create($data);

        $token = auth('api')->login($user);

        return [
            'user' => $user,
            'token' => $token,
        ];
    }

    public function login(array $credentials)
    {
        if (!$token = auth('api')->attempt($credentials)) {

            abort(response()->json([
                'message' => 'Credenciales invalidas',
            ], 401));
        }

        return [
            'user' => auth('api')->user(),
            'token' => $token,
        ];
    }

    public function logout(): void
    {
        auth('api')->logout();
    }

    public function refresh(): string
    {
        return auth('api')->refresh();
    }
}