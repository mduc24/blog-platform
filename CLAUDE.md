# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Laravel 10 blog platform with PHP backend, PostgreSQL database, Redis caching, and Vite-powered frontend. Dockerized for development.

## Common Commands

### Running the Application
```bash
docker-compose up              # Start all services (PostgreSQL, Redis, PHP-FPM, Nginx)
php artisan serve              # Run without Docker (requires PHP 8.1+, PostgreSQL)
npm run dev                    # Start Vite dev server with hot reloading
```

### Testing
```bash
php artisan test               # Run all tests
./vendor/bin/phpunit           # Alternative test runner
./vendor/bin/phpunit tests/Unit/ExampleTest.php  # Run single test file
./vendor/bin/phpunit --filter test_method_name   # Run specific test method
```

### Code Quality
```bash
docker-compose exec -T api ./vendor/bin/pint <file>   # Format specific PHP file
docker-compose exec -T api ./vendor/bin/pint          # Format all PHP files
```

**Important:** After creating or editing any PHP file, always run pint to format it:
```bash
docker-compose exec -T api ./vendor/bin/pint path/to/file.php
```

### Database
```bash
php artisan migrate            # Run migrations
php artisan migrate:refresh    # Reset and re-run migrations
php artisan db:seed            # Seed database
php artisan tinker             # Interactive REPL
```

### Frontend Build
```bash
npm run build                  # Production build
npm run dev                    # Development with HMR
```

## Architecture

**MVC Pattern with Laravel conventions:**

- `app/Models/` - Eloquent ORM models (database entities)
- `app/Http/Controllers/` - Request handlers
- `app/Http/Middleware/` - Request/response pipeline
- `app/Providers/` - Service registration and bootstrapping
- `resources/views/` - Blade templates
- `routes/web.php` - Web routes
- `routes/api.php` - API routes (Sanctum-protected)

**Infrastructure:**
- `config/` - Service configuration files
- `database/migrations/` - Database schema definitions
- `database/factories/` - Model factories for testing
- `database/seeders/` - Database seeders

## Docker Services

- **nginx**: Web server (port 8000)
- **php**: PHP-FPM 8.4 application
- **postgres**: PostgreSQL 15 (port 5432)
- **redis**: Redis 7 cache/session store (port 6379)

## Authentication

Uses Laravel Sanctum for API token authentication. User model at `app/Models/User.php` includes `HasApiTokens` trait.
