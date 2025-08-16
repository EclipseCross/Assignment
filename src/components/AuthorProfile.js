import React from 'react';
import { useParams, useLocation } from 'react-router-dom';
import '../components/author.css';

const AuthorProfile = () => {
  const { id } = useParams();
  const { state } = useLocation();
  const author = state?.author || {
    id: id,
    name: "Sarah Johnson",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    bio: "Senior Web Developer with 10 years of experience",
    articles: 42,
    followers: 1250,
    following: 86
  };

  const articles = [
    {
      id: 1,
      title: "The Future of Web Development in 2023",
      excerpt: "Exploring the latest trends in web development...",
      date: "October 15, 2023",
      likes: 124
    },
    {
      id: 2,
      title: "React Server Components Explained",
      excerpt: "A deep dive into the new paradigm of React...",
      date: "September 28, 2023",
      likes: 89
    }
  ];

  return (
    <div className="author-profile">
      <header>
        <img src={author.image} alt={author.name} className="author-image" />
        <h1>{author.name}</h1>
        <p className="bio">{author.bio}</p>
        
        <div className="stats">
          <div className="stat">
            <span className="count">{author.articles}</span>
            <span>Articles</span>
          </div>
          <div className="stat">
            <span className="count">{author.followers}</span>
            <span>Followers</span>
          </div>
          <div className="stat">
            <span className="count">{author.following}</span>
            <span>Following</span>
          </div>
        </div>
        
        <button className="follow-btn">Follow</button>
      </header>
      
      <section className="articles">
        <h2>Latest Articles</h2>
        {articles.map(article => (
          <div key={article.id} className="article-preview">
            <h3>{article.title}</h3>
            <p>{article.excerpt}</p>
            <div className="meta">
              <span>{article.date}</span>
              <span>❤️ {article.likes}</span>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default AuthorProfile;