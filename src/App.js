import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ArticlePage from './components/ArticlePage';
import AuthorProfile from './components/AuthorProfile';
import Layout from './components/Layout';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/article/:id" element={<ArticlePage />} />
          <Route path="/author/:id" element={<AuthorProfile />} />
          <Route path="/" element={<ArticlePage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;