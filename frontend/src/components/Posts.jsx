// In src/components/Posts.jsx

import React from 'react';
import Post from './Post';
import { useSelector } from 'react-redux';

const Posts = () => {
  const { posts } = useSelector(store => store.post);

  // CRITICAL FIX: Filter out any null or undefined values before mapping
  const validPosts = posts.filter(post => post); // Filters out null, undefined, and falsey values

  return (
    <div>
      {
        validPosts.map((post) => (
          // Use parentheses for implicit return (assuming the previous fix was applied)
          <Post key={post._id} post={post} />
        ))
      }
    </div>
  );
};

export default Posts;