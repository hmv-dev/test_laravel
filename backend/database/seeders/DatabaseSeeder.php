<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Article;
use App\Models\Comment;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $articles = [
            [
                'title' => 'Первый пост: Введение в Laravel',
                'content' => 'Laravel - это PHP фреймворк с элегантным синтаксисом...',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'title' => 'React и современный фронтенд',
                'content' => 'React позволяет создавать интерактивные UI с помощью компонентов...',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'title' => 'Docker для начинающих',
                'content' => 'Docker помогает упаковывать приложения в контейнеры...',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'title' => 'REST API лучшие практики',
                'content' => 'Правильное проектирование API важно для масштабируемости...',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'title' => 'Работа с базами данных',
                'content' => 'MySQL остается популярным выбором для веб-приложений...',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ];

        foreach ($articles as $articleData) {
            $article = Article::create($articleData);
            
            // Добавляем комментарии к каждой статье
            Comment::create([
                'article_id' => $article->id,
                'author_name' => 'Читатель',
                'content' => 'Отличная статья! Спасибо!',
                'created_at' => now(),
                'updated_at' => now(),
            ]);
            
            Comment::create([
                'article_id' => $article->id,
                'author_name' => 'Гость',
                'content' => 'Очень полезный материал.',
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }
    }
}
