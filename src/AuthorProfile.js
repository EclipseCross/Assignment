import React from 'react';
import { useParams, useLocation } from 'react-router-dom';

const AuthorProfile = () => {
  const { id } = useParams();
  const location = useLocation();
  const author = location.state?.author || {
    id: id,
    name: "Alex Johnson",
    image: "https://randomuser.me/api/portraits/men/75.jpg",
    bio: "Senior Web Developer with 8 years of experience",
    articles: 42,
    followers: 1250
  };

  return (
    <div className="author-profile">
      <div className="author-header">
        <img src={author.image} alt={author.name} className="author-image-large" />
        <h1>{author.name}</h1>
        <p className="author-bio">{author.bio}</p>
        
        <div className="author-stats">
          <div className="stat">
            <span className="stat-number">{author.articles}</span>
            <span className="stat-label">Articles</span>
          </div>
          <div className="stat">
            <span className="stat-number">{author.followers}</span>
            <span className="stat-label">Followers</span>
          </div>
        </div>
      </div>
      
      <div className="author-articles">
        <h2>Latest Articles</h2>
        <div className="article-preview">
          <h3>The Future of Web Development in 2025</h3>
          <p>Web development continues to evolve rapidly...</p>
        </div>
        <div className="article-preview">
          <h3>React Server Components Explained</h3>
          <p>Understanding the new paradigm in React development...</p>
        </div>
      </div>
    </div>
  );
};

export default AuthorProfile;