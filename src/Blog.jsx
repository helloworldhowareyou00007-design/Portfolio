
import React from "react";

export default function Blog() {
  const posts = [
    {
      title: "🌱 My Journey in Computer Science",
      content:
        "I started my Computer Science degree with curiosity and excitement. Projects like ATM System and FitnessPoint taught me real-world coding and problem-solving.",
    },
    {
      title: "💻 Learning React",
      content:
        "React was challenging at first, but building my own portfolio website gave me confidence to keep learning frontend frameworks.",
    },
    {
      title: "🎯 My Goals",
      content:
        "I want to become strong in web development, improve my knowledge of Java and Python, and keep growing as a student and sports enthusiast.",
    },
  ];

  return (
    <div>
      <h1>My Blog</h1>
      <div className="grid">
        {posts.map((post, i) => (
          <div key={i} className="card blog-card">
            <h2>{post.title}</h2>
            <p>{post.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}


