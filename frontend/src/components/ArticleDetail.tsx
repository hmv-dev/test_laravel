import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import type { ArticleWithComments, Comment } from '../types';
import './ArticleDetail.css'

const API_URL = '/api';

interface CommentFormData {
    author_name: string;
    content: string;
}

const ArticleDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [article, setArticle] = useState<ArticleWithComments | null>(null);
    const [comments, setComments] = useState<Comment[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [newComment, setNewComment] = useState<CommentFormData>({ author_name: '', content: '' });
    const [submitting, setSubmitting] = useState<boolean>(false);
    const [deleting, setDeleting] = useState<boolean>(false);

    useEffect(() => {
        fetchArticle();
    }, [id]);

    const fetchArticle = async (): Promise<void> => {
        try {
            const response = await axios.get<ArticleWithComments>(`${API_URL}/articles/${id}`);
            setArticle(response.data);
            setComments(response.data.comments || []);
            setLoading(false);
        } catch (err) {
            setError('Статья не найдена');
            setLoading(false);
        }
    };

    const handleCommentSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
        e.preventDefault();
        if (!newComment.author_name.trim() || !newComment.content.trim()) {
            alert('Заполните все поля');
            return;
        }

        setSubmitting(true);
        try {
            const response = await axios.post<Comment>(`${API_URL}/articles/${id}/comments`, newComment);
            setComments([...comments, response.data]);
            setNewComment({ author_name: '', content: '' });
        } catch (err) {
            alert('Ошибка при добавлении комментария');
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (): Promise<void> => {
        if (!confirm('Вы уверены, что хотите удалить эту статью? Все комментарии также будут удалены.')) {
            return;
        }

        setDeleting(true);
        try {
            await axios.delete(`${API_URL}/articles/${id}`);
            navigate('/');
        } catch (err) {
            alert('Ошибка при удалении статьи');
            setDeleting(false);
        }
    };

    if (loading) return <div className="loading">Загрузка...</div>;
    if (error) return <div className="error">{error}</div>;
    if (!article) return <div className="error">Статья не найдена</div>;

    return (
        <div className="article-detail">
            <div className="article-header">
                <button onClick={() => navigate('/')} className="back-btn">← Назад</button>
                <button 
                    onClick={handleDelete} 
                    className="delete-btn"
                    disabled={deleting}
                >
                    {deleting ? 'Удаление...' : '🗑 Удалить статью'}
                </button>
            </div>
            
            <article>
                <h1>{article.title}</h1>
                <div className="article-meta">
                    📅 {new Date(article.created_at).toLocaleDateString('ru-RU')}
                </div>
                <div className="article-content">
                    {article.content}
                </div>
            </article>

            <div className="comments-section">
                <h2>Комментарии ({comments.length})</h2>
                
                <form onSubmit={handleCommentSubmit} className="comment-form">
                    <input
                        type="text"
                        placeholder="Ваше имя"
                        value={newComment.author_name}
                        onChange={(e) => setNewComment({...newComment, author_name: e.target.value})}
                        required
                    />
                    <textarea
                        placeholder="Ваш комментарий"
                        rows={4}
                        value={newComment.content}
                        onChange={(e) => setNewComment({...newComment, content: e.target.value})}
                        required
                    />
                    <button type="submit" disabled={submitting}>
                        {submitting ? 'Отправка...' : 'Отправить комментарий'}
                    </button>
                </form>

                <div className="comments-list">
                    {comments.length === 0 ? (
                        <p>Пока нет комментариев. Будьте первым!</p>
                    ) : (
                        comments.map(comment => (
                            <div key={comment.id} className="comment">
                                <div className="comment-header">
                                    <strong>{comment.author_name}</strong>
                                    <span>{new Date(comment.created_at).toLocaleDateString('ru-RU')}</span>
                                </div>
                                <p>{comment.content}</p>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default ArticleDetail;