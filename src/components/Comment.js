import React, { useState } from 'react';
import ReactionButton from './ReactionButton';

const Comment = ({ comment }) => {
  const [selectedReaction, setSelectedReaction] = useState(null);

  const handleReactionClick = (reactionType) => {
    setSelectedReaction(selectedReaction === reactionType ? null : reactionType);
  };

  return (
    <div className="comment">
      <div className="comment-header">
        <img 
          src={comment.authorImage} 
          alt={comment.author} 
          className="comment-author-image"
        />
        <div className="comment-author-info">
          <span className="comment-author">{comment.author}</span>
          <span className="comment-date">{comment.date}</span>
        </div>
      </div>
      
      <div className="comment-content">
        <p>{comment.content}</p>
      </div>
      
      <div className="comment-reactions">
        <ReactionButton 
          type="like" 
          count={comment.reactions.likes} 
          active={selectedReaction === 'like'}
          onClick={() => handleReactionClick('like')}
          small
        />
        <ReactionButton 
          type="reply" 
          count={comment.reactions.replies} 
          active={selectedReaction === 'reply'}
          onClick={() => handleReactionClick('reply')}
          small
        />
      </div>
    </div>
  );
};

export default Comment;