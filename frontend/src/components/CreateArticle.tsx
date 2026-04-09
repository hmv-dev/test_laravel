import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import type { Article } from '../types';
import './CreateArticle.css';

const API_URL = '/api';

interface ArticleFormData {
    title: string;
    content: string;
}

const CreateArticle: React.FC = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState<ArticleFormData>({ title: '', content: '' });
    const [submitting, setSubmitting] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
        e.preventDefault();
        if (!formData.title.trim() || !formData.content.trim()) {
            setError('Заполните все поля');
            return;
        }

        setSubmitting(true);
        setError(null);
        
        try {
            const response = await axios.post<Article>(`${API_URL}/articles`, formData);
            navigate(`/article/${response.data.id}`);
        } catch (err) {
            setError('Ошибка при создании статьи');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="create-article">
            <h1>Создать новую статью</h1>
            {error && <div className="error">{error}</div>}
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Заголовок</label>
                    <input
                        type="text"
                        value={formData.title}
                        onChange={(e) => setFormData({...formData, title: e.target.value})}
                        placeholder="Введите заголовок статьи"
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Содержание</label>
                    <textarea
                        value={formData.content}
                        onChange={(e) => setFormData({...formData, content: e.target.value})}
                        placeholder="Введите текст статьи"
                        rows={12}
                        required
                    />
                </div>
                <button type="submit" disabled={submitting}>
                    {submitting ? 'Публикация...' : 'Опубликовать статью'}
                </button>
            </form>
        </div>
    );
};

export default CreateArticle;