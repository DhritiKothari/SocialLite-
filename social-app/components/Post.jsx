// components/Post.jsx
import React, { useState } from 'react';

const Post = ({ post, user }) => {
  // Simple state for liking functionality
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(isLiked ? likeCount - 1 : likeCount + 1);
  };

  return (
    <div className="post-card" style={postCardStyle}>
      <div className="post-header" style={postHeaderStyle}>
        <img 
          src={user.profilePicURL} 
          alt={`${post.username}'s profile`} 
          style={profilePicStyle} 
        />
        <strong style={{ marginLeft: '10px' }}>{post.username}</strong>
      </div>
      
      <img 
        src={post.imageURL} 
        alt="Post content" 
        style={postImageStyle} 
      />
      
      <div className="post-actions" style={postActionStyle}>
        <button onClick={handleLike} style={likeButtonStyle}>
          {isLiked ? '❤️' : '🤍'}
        </button>
        <span style={{ marginLeft: '10px' }}>{likeCount.toLocaleString()} likes</span>
      </div>
      
      <p style={captionStyle}>
        <strong>{post.username}</strong> {post.caption}
      </p>
      <small style={timestampStyle}>{post.timestamp}</small>
    </div>
  );
};

// **Basic Inline Styles (Replace with a CSS/SCSS file for better practice)**
const postCardStyle = {
  border: '1px solid #dbdbdb',
  borderRadius: '3px',
  maxWidth: '600px',
  margin: '20px auto',
  backgroundColor: 'white',
};

const postHeaderStyle = {
  display: 'flex',
  alignItems: 'center',
  padding: '10px',
};

const profilePicStyle = {
  width: '32px',
  height: '32px',
  borderRadius: '50%',
  objectFit: 'cover',
};

const postImageStyle = {
  width: '100%',
  height: 'auto',
  display: 'block',
};

const postActionStyle = {
  padding: '10px',
  display: 'flex',
  alignItems: 'center',
};

const likeButtonStyle = {
  fontSize: '24px',
  background: 'none',
  border: 'none',
  cursor: 'pointer',
};

const captionStyle = {
  padding: '0 10px',
  marginBottom: '5px',
};

const timestampStyle = {
  display: 'block',
  padding: '0 10px 10px',
  color: '#8e8e8e',
  fontSize: '10px',
  textTransform: 'uppercase',
};

export default Post;