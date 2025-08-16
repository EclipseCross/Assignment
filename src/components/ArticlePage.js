import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactionButton from './ReactionButton';
import Comment from './Comment';
import Pagination from './Pagination';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

const ArticlePage = () => {
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedReaction, setSelectedReaction] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    // Simulate API fetch
    setTimeout(() => {
      setArticle({
        id: 1,
        title: "The Future of Web Development in 2023",
        content: "Web development continues to evolve at an unprecedented pace. With the rise of server components, edge computing, and AI-assisted development, we're witnessing a paradigm shift in how we build applications. This article explores these cutting-edge technologies and their practical applications.",
        author: {
          id: 101,
          name: "Sarah Johnson",
          image: "https://randomuser.me/api/portraits/women/44.jpg",
          bio: "Senior Web Developer | React Specialist | Tech Writer"
        },
        date: "October 15, 2023",
        readTime: "8 min read",
        reactions: {
          likes: 124,
          comments: 28,
          shares: 15,
          bookmarks: 42
        },
        comments: [
          // ... (same as before)
        ]
      });
      setLoading(false);
    }, 1000);
  }, []);

  const handleReactionClick = (reactionType) => {
    setSelectedReaction(selectedReaction === reactionType ? null : reactionType);
  };

  if (loading) {
    return (
      <div className="article-page">
        <article className="article-card">
          <Skeleton height={40} width="80%" />
          <div className="author-meta">
            <Skeleton circle width={48} height={48} />
            <div style={{ flex: 1, marginLeft: '1rem' }}>
              <Skeleton width="40%" />
              <Skeleton width="30%" />
            </div>
          </div>
          <Skeleton count={5} />
        </article>
      </div>
    );
  }

  return (
    <div className="article-page">
      <article className="article-card">
        <div className="article-meta">
          <span className="read-time">{article.readTime}</span>
          <span className="article-date">{article.date}</span>
        </div>
        
        <h1>{article.title}</h1>
        
        <div className="author-meta">
          <Link 
            to={`/author/${article.author.id}`}
            state={{ author: article.author }}
            className="author-link"
          >
            <img 
              src={article.author.image} 
              alt={article.author.name} 
              className="author-image"
              loading="lazy"
            />
            <div className="author-info">
              <span className="author-name">{article.author.name}</span>
              <span className="author-bio">{article.author.bio}</span>
            </div>
          </Link>
        </div>
        
        <div className="article-content">
          <p>{article.content}</p>
          <div className="article-tags">
            <span className="tag">#WebDev</span>
            <span className="tag">#React</span>
            <span className="tag">#FutureTech</span>
          </div>
        </div>
        
        <div className="reactions">
          <ReactionButton 
            type="like" 
            count={article.reactions.likes}
            active={selectedReaction === 'like'}
            onClick={() => handleReactionClick('like')}
          />
          {/* Other reaction buttons */}
        </div>
      </article>
      
      {/* Comments and Pagination */}
    </div>
  );
};

export default ArticlePage;