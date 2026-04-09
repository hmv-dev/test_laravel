import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ArticleList from './components/ArticleList';
import ArticleDetail from './components/ArticleDetail';
import CreateArticle from './components/CreateArticle';
import './App.css';

const App: React.FC = () => {
    return (
        <Router>
            <div className="App">
                <nav className="navbar">
                    <div className="container">
                        <Link to="/" className="navbar-brand">Блог</Link>
                        <Link to="/create" className="nav-link">Создать статью</Link>
                    </div>
                </nav>
                <div className="container main-content">
                    <Routes>
                        <Route path="/" element={<ArticleList />} />
                        <Route path="/article/:id" element={<ArticleDetail />} />
                        <Route path="/create" element={<CreateArticle />} />
                    </Routes>
                </div>
            </div>
        </Router>
    );
};

export default App;