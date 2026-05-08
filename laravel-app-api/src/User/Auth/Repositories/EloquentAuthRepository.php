<?php

namespace Src\User\Auth\Repositories;

use Src\User\Auth\Models\User;
use Src\User\Auth\Repositories\Contracts\AuthRepositoryInterface;

class EloquentAuthRepository implements AuthRepositoryInterface
{
    public function create(array $data)
    {
        return User::query()->create($data);
    }

    public function findByEmail(string $email)
    {
        return User::query()
            ->where('email', $email)
            ->first();
    }
}