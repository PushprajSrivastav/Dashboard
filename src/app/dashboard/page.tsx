"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import DashboardLayout from "@/components/dashboard/DashboardLayout";

interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

// Sample data to replace Latin text
const samplePosts = [
  {
    id: 1,
    title: "Introduction to Web Development",
    body: "Learn the basics of web development including HTML, CSS, and JavaScript. This comprehensive guide will help you get started with modern web development practices and tools...",
    userId: 1,
  },
  {
    id: 2,
    title: "Getting Started with React",
    body: "React is a popular JavaScript library for building user interfaces. Learn how to create components, manage state, and build interactive web applications...",
    userId: 1,
  },
  {
    id: 3,
    title: "Understanding TypeScript",
    body: "TypeScript adds static typing to JavaScript, making it more robust and maintainable. Discover how to use TypeScript in your projects and improve code quality...",
    userId: 1,
  },
  {
    id: 4,
    title: "Mastering Next.js",
    body: "Next.js is a powerful React framework for production. Learn about server-side rendering, routing, API routes, and how to build scalable applications...",
    userId: 1,
  },
  {
    id: 5,
    title: "CSS Best Practices",
    body: "Explore modern CSS techniques, including Flexbox, Grid, and responsive design. Learn how to write maintainable and scalable CSS for your web projects...",
    userId: 1,
  },
  {
    id: 6,
    title: "JavaScript ES6+ Features",
    body: "Discover the modern features of JavaScript including arrow functions, destructuring, async/await, and modules. Stay up-to-date with the latest JavaScript capabilities...",
    userId: 1,
  },
  {
    id: 7,
    title: "Backend Development with Node.js",
    body: "Learn how to build scalable backend services using Node.js. Understand Express.js, middleware, database integration, and RESTful API development...",
    userId: 1,
  },
  {
    id: 8,
    title: "Database Design Principles",
    body: "Understanding database design is crucial for web development. Learn about normalization, relationships, and how to structure your data effectively...",
    userId: 1,
  },
  {
    id: 9,
    title: "API Development Guide",
    body: "Learn how to design and develop robust APIs. Understand RESTful principles, authentication, error handling, and API documentation...",
    userId: 1,
  },
  {
    id: 10,
    title: "Web Security Fundamentals",
    body: "Security is essential in web development. Learn about common vulnerabilities, authentication, authorization, and how to protect your applications...",
    userId: 1,
  },
];

export default function DashboardPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [filteredPosts, setFilteredPosts] = useState<Post[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const postsPerPage = 5;

  useEffect(() => {
    fetchPosts();
  }, []);

  useEffect(() => {
    const filtered = posts.filter(
      (post) =>
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.id.toString().includes(searchTerm)
    );
    setFilteredPosts(filtered);
    setCurrentPage(1);
  }, [searchTerm, posts]);

  const fetchPosts = async () => {
    try {
      // Instead of fetching from API, use our sample data
      setPosts(samplePosts);
      setFilteredPosts(samplePosts);
      setLoading(false);
    } catch (err) {
      setError("Failed to load posts");
      setLoading(false);
    }
  };

  // Pagination
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

  const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Learning Resources
          </h1>
          <input
            type="text"
            placeholder="Search by title or ID..."
            className="px-4 py-2 border dark:border-gray-700 rounded-md w-64 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 dark:border-indigo-400"></div>
          </div>
        ) : error ? (
          <div className="bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-700 text-red-700 dark:text-red-200 px-4 py-3 rounded">
            {error}
          </div>
        ) : (
          <>
            <div className="bg-white dark:bg-gray-800 shadow rounded-lg overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-900">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Article ID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Title
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Description
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {currentPosts.map((post) => (
                    <tr
                      key={post.id}
                      className="hover:bg-gray-50 dark:hover:bg-gray-700"
                    >
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                        #{post.id}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-100">
                        {post.title}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                        {post.body.slice(0, 100)}...
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex justify-center space-x-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (number) => (
                  <button
                    key={number}
                    onClick={() => paginate(number)}
                    className={`px-3 py-1 rounded transition-colors duration-200 ${
                      currentPage === number
                        ? "bg-indigo-600 dark:bg-indigo-500 text-white"
                        : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
                    }`}
                  >
                    {number}
                  </button>
                )
              )}
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  );
}
