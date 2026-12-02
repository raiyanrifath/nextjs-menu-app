import React from 'react';

const Post = ({post}) => {
    return (
        <div className='border border-gray-300 p-4 rounded mb-4'>
            <p>{post.title}</p>
            <p>{post.body}</p>
            <p> {post.userId}</p>
            <p>{post.id}</p>
        </div>
    );
};

export default Post;