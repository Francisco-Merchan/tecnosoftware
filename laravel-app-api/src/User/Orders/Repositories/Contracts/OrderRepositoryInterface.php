<?php

namespace Src\User\Orders\Repositories\Contracts;

interface OrderRepositoryInterface
{
    public function getAll();

    public function findById(int $id);

    public function create(array $data);

}