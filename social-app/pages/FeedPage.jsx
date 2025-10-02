// pages/FeedPage.jsx
import React from 'react';
import Post from '../components/Post';
import { posts, users } from '../data/mockData';

const FeedPage = () => {
  // Function to find the user details for a given post
  const findUser = (userId) => users.find(u => u.id === userId) || {};

  return (
    <div style={feedPageStyle}>
      <h2 style={{ textAlign: 'center', margin: '0 0 20px 0', color: '#262626' }}>The Scroll</h2>
      
      {/* Map through the posts array to display the feed */}
      {posts.map(post => (
        <Post 
          key={post.id} 
          post={post} 
          user={findUser(post.userId)} 
        />
      ))}
    </div>
  );
};

const feedPageStyle = {
  paddingTop: '20px',
  backgroundColor: '#fafafa',
  minHeight: '100vh',
};

export default FeedPage;