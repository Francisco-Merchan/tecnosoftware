#!/bin/sh

echo "Esperando MySQL..."

while ! nc -z mysql 3306; do
  sleep 1
done

echo "MySQL iniciado correctamente"

composer install

php artisan key:generate

php artisan migrate:fresh --seed

apache2-foreground