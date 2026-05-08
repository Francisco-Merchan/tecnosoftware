<?php

namespace Src\User\Auth\Controllers;

use App\Http\Controllers\Controller;

use Src\User\Auth\Services\AuthService;

use Src\User\Auth\Requests\LoginRequest;
use Src\User\Auth\Requests\RegisterRequest;

use Src\User\Auth\Responses\AuthResponse;

class AuthController extends Controller
{
    public function __construct(
        private AuthService $service
    ) {
    }

    public function register(
        RegisterRequest $request
    ) {

        $data = $this->service->register(
            $request->validated()
        );

        return (new AuthResponse($data))
            ->additional([
                'message' => 'Usuario registrado correctamente',
            ])
            ->response()
            ->setStatusCode(201);
    }

    public function login(
        LoginRequest $request
    ) {
        $data = $this->service->login(
            $request->validated()
        );

        return (new AuthResponse($data))
            ->additional([
                'message' => 'Login Exitoso',
            ]);
    }

    public function logout()
    {
        $this->service->logout();

        return response()->json([
            'message' => 'Logout exitoso',
        ]);
    }

    public function refresh()
    {
        $token = $this->service->refresh();

        return response()->json([
            'access_token' => $token,
            'token_type' => 'bearer',
            'user' => auth('api')->user()
        ]);
    }
}