<?php

namespace Src\User\Orders\Errors;

use Exception;

class OrderNotFoundException extends Exception
{
    protected $message = 'Order not found';
}