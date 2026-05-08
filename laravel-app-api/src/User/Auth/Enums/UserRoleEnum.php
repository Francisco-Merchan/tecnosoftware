<?php

namespace Src\User\Auth\Enums;

enum UserRoleEnum: string
{
    case Admin = 'admin';
    case User = 'user';
}