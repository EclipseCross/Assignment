import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';

// Dummy article data
const articleData = {
  id: 1,
  title: "The Future of Web Development in 2025",
  content: "Web development continues to evolve rapidly. The introduction of new frameworks and tools has revolutionized how we build applications. In this article, we explore the latest trends including server components, edge computing, and AI-assisted development.",
  author: {
    id: 101,
    name: "Alex Johnson",
    image: "https://randomuser.me/api/portraits/men/75.jpg",
    bio: "Senior Web Developer with 8 years of experience"
  },
  date: "August 15, 2025",
  reactions: {
    likes: 124,
    comments: 28,
    shares: 15
  },
  comments: [
    {
      id: 1,
      author: "Sam Wilson",
      content: "Great insights! The section about AI tools was particularly interesting.",
      date: "August 16, 2025",
      reactions: {
        likes: 5,
        replies: 2
      }
    },
    {
      id: 2,
      author: "Taylor Smith",
      content: "I'd love to see more examples of server components in action.",
      date: "August 16, 2025",
      reactions: {
        likes: 3,
        replies: 1
      }
    }
  ]
};

// Dummy pagination data
const paginationData = Array.from({ length: 5 }, (_, i) => ({
  id: i + 1,
  title: `Article ${i + 1}`,
  excerpt: `This is article ${i + 1} about web development trends`
}));

const ArticlePage = () => {
  const { id } = useParams();
  const [selectedReaction, setSelectedReaction] = useState(null);
  const [selectedCommentReactions, setSelectedCommentReactions] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  
  const article = articleData;
  
  const handleReactionClick = (reactionType) => {
    setSelectedReaction(selectedReaction === reactionType ? null : reactionType);
  };
  
  const handleCommentReactionClick = (commentId, reactionType) => {
    setSelectedCommentReactions(prev => ({
      ...prev,
      [commentId]: prev[commentId] === reactionType ? null : reactionType
    }));
  };
  
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="article-page">
      <div className="article-container">
        <h1 className="article-title">{article.title}</h1>
        
        <div className="article-meta">
          <Link 
            to={`/author/${article.author.id}`} 
            state={{ author: article.author }}
            className="author-link"
          >
            <img 
              src={article.author.image} 
              alt={article.author.name} 
              className="author-image"
            />
            <span className="author-name">{article.author.name}</span>
          </Link>
          <span className="article-date">{article.date}</span>
        </div>
        
        <div className="article-content">
          <p>{article.content}</p>
        </div>
        
        <div className="article-reactions">
          <button 
            className={`reaction-btn ${selectedReaction === 'like' ? 'active' : ''}`}
            onClick={() => handleReactionClick('like')}
          >
            <span className="icon">👍</span> {article.reactions.likes}
          </button>
          <button 
            className={`reaction-btn ${selectedReaction === 'comment' ? 'active' : ''}`}
            onClick={() => handleReactionClick('comment')}
          >
            <span className="icon">💬</span> {article.reactions.comments}
          </button>
          <button 
            className={`reaction-btn ${selectedReaction === 'share' ? 'active' : ''}`}
            onClick={() => handleReactionClick('share')}
          >
            <span className="icon">↗️</span> {article.reactions.shares}
          </button>
        </div>
        
        <div className="comments-section">
          <h3>Comments ({article.comments.length})</h3>
          
          {article.comments.map(comment => (
            <div key={comment.id} className="comment">
              <div className="comment-header">
                <div className="comment-author">{comment.author}</div>
                <div className="comment-date">{comment.date}</div>
              </div>
              <div className="comment-content">{comment.content}</div>
              <div className="comment-reactions">
                <button 
                  className={`reaction-btn ${selectedCommentReactions[comment.id] === 'like' ? 'active' : ''}`}
                  onClick={() => handleCommentReactionClick(comment.id, 'like')}
                >
                  <span className="icon">👍</span> {comment.reactions.likes}
                </button>
                <button 
                  className={`reaction-btn ${selectedCommentReactions[comment.id] === 'reply' ? 'active' : ''}`}
                  onClick={() => handleCommentReactionClick(comment.id, 'reply')}
                >
                  <span className="icon">↩️</span> {comment.reactions.replies}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="pagination">
        {paginationData.map(item => (
          <button
            key={item.id}
            className={`page-btn ${currentPage === item.id ? 'active' : ''}`}
            onClick={() => handlePageChange(item.id)}
          >
            {item.id}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ArticlePage;