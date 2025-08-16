import React from 'react';

const icons = {
  like: '👍',
  comment: '💬',
  share: '↗️',
  bookmark: '🔖',
  reply: '↩️'
};

const ReactionButton = ({ type, count, active, onClick, small = false }) => {
  return (
    <button
      className={`reaction-btn ${active ? 'active' : ''} ${small ? 'small' : ''}`}
      onClick={onClick}
    >
      <span className="icon">{icons[type]}</span>
      {count > 0 && <span className="count">{count}</span>}
    </button>
  );
};

export default ReactionButton;