import React, { useState } from 'react';
import './App.css';

function App() {
  // --- State ---
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [filter, setFilter] = useState("all");

  // --- 1. Add Book ---
  const handleAddBook = () => {
    if (title.trim() === "" || author.trim() === "") {
      alert("الرجاء إدخال اسم الكتاب والمؤلف");
      return;
    }

    const newBook = {
      id: Date.now(),
      title: title,
      author: author,
      read: false
    };

    setBooks([...books, newBook]);
    setTitle("");
    setAuthor("");
  };

  // --- 2. Update Status (Mark as Read) ---
  const markAsRead = (id) => {
    const updatedBooks = books.map((book) => {
      if (book.id === id) {
        return { ...book, read: true };
      }
      return book;
    });
    setBooks(updatedBooks);
  };

  // --- 3. Delete Book (New Feature) ---
  const handleDelete = (id) => {
    // ننشئ مصفوفة جديدة تحتوي على كل الكتب ما عدا الكتاب الذي نريد حذفه
    const updatedBooks = books.filter((book) => book.id !== id);
    setBooks(updatedBooks);
  };

  // --- 4. Filter Logic ---
  const getFilteredBooks = () => {
    if (filter === "read") {
      return books.filter((book) => book.read === true);
    } else if (filter === "not-read") {
      return books.filter((book) => book.read === false);
    } else {
      return books;
    }
  };

  return (
    <div className="container">
      <h1>📚 قائمة القراءة</h1>

      {/* Inputs */}
      <div className="input-group">
        <input
          type="text"
          placeholder="اسم الكتاب"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="اسم المؤلف"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />
        <button onClick={handleAddBook} className="add-btn">Add Book</button>
      </div>

      <hr />

      {/* Filters */}
      <div className="filters">
        <button 
          onClick={() => setFilter("all")} 
          className={filter === "all" ? "active" : ""}
        >
          All
        </button>
        <button 
          onClick={() => setFilter("read")} 
          className={filter === "read" ? "active" : ""}
        >
          Read
        </button>
        <button 
          onClick={() => setFilter("not-read")} 
          className={filter === "not-read" ? "active" : ""}
        >
          Not Read
        </button>
      </div>

      {/* List Display */}
      <div className="book-list">
        {getFilteredBooks().length === 0 ? (
          <p>لا توجد كتب لعرضها حالياً.</p>
        ) : (
          getFilteredBooks().map((book) => (
            <div key={book.id} className={`book-card ${book.read ? "read-mode" : ""}`}>
              <h3>{book.title}</h3>
              <p>✍️ {book.author}</p>
              
              <div className="actions">
                {/* زر الحالة (أو علامة الصح) */}
                <div className="status-section">
                    {book.read ? (
                    <span className="badge-read">✅ تمت القراءة</span>
                    ) : (
                    <button onClick={() => markAsRead(book.id)} className="read-btn">
                        Mark as Read
                    </button>
                    )}
                </div>

                {/* زر الحذف الجديد */}
                <button onClick={() => handleDelete(book.id)} className="delete-btn">
                  🗑️ حذف
                </button>
              </div>

            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;