// src/App.js
import React, { useState, useEffect } from "react";
import PostList from "./components/PostList";
import "./App.css";

const App = () => {
  const [posts, setPosts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const postsPerPage = 6; // Number of posts to show at once

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      const res = await fetch("https://jsonplaceholder.typicode.com/posts");
      const data = await res.json();
      setPosts(data);
      setLoading(false);
    };

    fetchPosts();
  }, []);

  // Calculate the posts for the current page
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost);

  // Change page
  const nextPage = () => {
    if (currentPage < Math.ceil(posts.length / postsPerPage)) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  if (loading) {
    return <h2>Loading posts...</h2>;
  }

  return (
    <>
      <div className="header text-3xl font-bold text-center my-4">
        <h1>Blog Posts</h1>
      </div>
      <div className="container">
        <div className="post-list">
          {currentPosts.map((post) => (
            <PostList key={post.id} post={post} />
          ))}
        </div>
        <div className="pagination-buttons">
          <button onClick={prevPage} disabled={currentPage === 1}>
            Previous
          </button>
          <span>
            {" "}
            Page {currentPage} of {Math.ceil(posts.length / postsPerPage)}{" "}
          </span>
          <button
            onClick={nextPage}
            disabled={currentPage === Math.ceil(posts.length / postsPerPage)}
          >
            Next
          </button>
        </div>
      </div>
    </>
  );
};

export default App;
