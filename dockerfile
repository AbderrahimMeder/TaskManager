FROM php:8.4-cli

RUN apt-get update \
    && apt-get install -y \
        libpq-dev \
        curl \
        git \
        unzip \
    && docker-php-ext-install pdo_pgsql \
    && curl -fsSL https://deb.nodesource.com/setup_22.x | bash - \
    && apt-get install -y nodejs \
    && rm -rf /var/lib/apt/lists/*

COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

WORKDIR /var/www

CMD ["php", "artisan", "serve", "--host=0.0.0.0", "--port=8000"]