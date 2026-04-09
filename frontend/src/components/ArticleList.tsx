import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import type { Article } from '../types';

const API_URL = '/api';

const ArticleList: React.FC = () => {
    const [articles, setArticles] = useState<Article[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchArticles();
    }, []);

    const fetchArticles = async (): Promise<void> => {
        try {
            const response = await axios.get<Article[]>(`${API_URL}/articles`);
            setArticles(response.data);
            setLoading(false);
        } catch (err) {
            setError('Ошибка загрузки статей');
            setLoading(false);
        }
    };

    if (loading) return <div className="loading">Загрузка...</div>;
    if (error) return <div className="error">{error}</div>;

    return (
        <div>
            <h1>Все статьи</h1>
            <div className="articles-grid">
                {articles.map(article => (
                    <article key={article.id} className="article-card">
                        <Link to={`/article/${article.id}`}>
                            <h2>{article.title}</h2>
                        </Link>
                        <div className="article-meta">
                            <span>📅 {new Date(article.created_at).toLocaleDateString('ru-RU')}</span>
                            <span>💬 Комментариев: {article.comments_count || 0}</span>
                        </div>
                        <p className="article-preview">
                            {article.content.length > 150 
                                ? article.content.substring(0, 150) + '...' 
                                : article.content}
                        </p>
                        <Link to={`/article/${article.id}`} className="read-more">Читать далее →</Link>
                    </article>
                ))}
            </div>
        </div>
    );
};

export default ArticleList;