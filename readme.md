# Блог с комментариями

Простое веб-приложение блога на Laravel + React с Docker-контейнеризацией.

## Функционал

- Просмотр списка всех статей
- Просмотр отдельной статьи с комментариями
- Создание новой статьи
- Удаление статьи с её комментариями
- Добавление комментариев к статьям

## Технологии

- **Backend**: Laravel 13, PHP 8.4, MySQL 8
- **Frontend**: React 18, TypeScript, Vite, React Router, Axios
- **Containerization**: Docker, Docker Compose, Nginx

### Инструкция по установке

1. **Клонировать репозиторий**
```bash
git clone <your-repo-url>
cd blog
```
2. **Запуск проекта**

```bash
docker-compose up -d --build

docker exec -it blog_php composer install # Установка Composer зависимостей

docker exec -it blog_php cp .env.example .env # Создание .env файла

docker exec -it blog_php php artisan key:generate # Генерация ключа приложения

Отредактируйте файл backend/.env:
DB_CONNECTION=mysql
DB_HOST=mysql
DB_PORT=3306
DB_DATABASE=blog
DB_USERNAME=blog_user
DB_PASSWORD=secret


docker exec -it blog_php php artisan migrate # Создание таблиц в базе данных

docker exec -it blog_php php artisan db:seed # Заполнение базы тестовыми данными 

```

3. Установка и запуск фронтенда

```bash
# Переход в папку фронтенда
cd frontend

# Установка зависимостей
npm install

# Запуск в режиме разработки
npm run devs
```
