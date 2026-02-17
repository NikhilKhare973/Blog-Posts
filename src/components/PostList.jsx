// src/components/PostCard.js
import React from "react";
import { useState, useEffect } from "react";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const PostList = ({ post }) => {
  const [date, setDate] = useState(new Date());

  useEffect(() => {
    // Update the date every second
    const timer = setInterval(() => {
      setDate(new Date());
    }, 1000);

    // Clean up timer on component unmount
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      className=" hover:bg-blue-100"
      style={{
        border: "1px solid #ccc",
        padding: "15px",
        margin: "10px",
        borderRadius: "5px",
        width: "300px",
      }}
    >
      {/* <i class="fa-solid fa-xmark"></i> */}
      <p className=" font-bold text-red-500 text-xl text-right">X</p>
      <h1 className="text-xl solid black font-bold">{post.title}</h1>
      <p>{post.body.substring(0, 100)}...</p>
      <p className="font-bold text-gray-500">
        {" "}
        {date.toLocaleDateString()} {date.toLocaleTimeString()}{" "}
      </p>

      <img
        src="https://picsum.photos/200
"
        alt=""
      />
    </div>
  );
};

export default PostList;
