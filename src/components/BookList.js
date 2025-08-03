import React, { useState, useEffect } from 'react';
import { fetchBooks } from '../services/bookService';
import { useNavigate } from 'react-router-dom';
import '../assets/styles/BookList.css';

const BookList = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const loadBooks = async () => {
      try {
        setLoading(true);
        const booksData = await fetchBooks();
        setBooks(booksData);
        setError(null);
      } catch (err) {
        // If authentication failed, redirect to login
        if (err.message.includes('Authentication failed') || err.message.includes('No authentication token')) {
          navigate('/login');
        } else {
          setError('Failed to fetch books. Please try again later.');
        }
        console.error('Error loading books:', err);
      } finally {
        setLoading(false);
      }
    };

    loadBooks();
  }, [navigate]);

  if (loading) {
    return <div className="book-list-loading">Loading books...</div>;
  }

  if (error) {
    return <div className="book-list-error">{error}</div>;
  }

  return (
    <div className="book-list-container">
      <h2>Book Collection</h2>
      <div className="book-list">
        {books.length === 0 ? (
          <div className="no-books">No books available</div>
        ) : (
          <div className="book-grid">
            {books.map((book) => (
              <div key={book.id} className="book-card">
                <h3 className="book-title">{book.name}</h3>
                <p className="book-author">by {book.author}</p>
                <p className="book-publication">Published by: {book.publication}</p>
                <p className="book-published">Published: {book.published}</p>
                <p className="book-quantity">Available copies: {book.quantity}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BookList;
