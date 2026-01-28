import { useState } from 'react'

import './App.css'
import Bookshelf from './components/Bookshelf/Bookshelf.jsx'

// src/App.jsx

const App = () => {
  const [books, setBooks] = useState([])
  const [newBook, setNewBook] = useState({
    title: '',
    author: '',
  })
  const handleInputChange = (event) => {
    const { name, value } = event.target
    setNewBook({
      ...newBook,
      [name]: value,
    })
  }
  const handleFormSubmit = (event) => {
    event.preventDefault()
    setBooks([
      ...books, 
      newBook])
    setNewBook({ title: '', author: '' })
  }

  return (
    <>
      <h1>My Bookshelf</h1>
      <Bookshelf
        books={books}
        newBook={newBook}
        handleInputChange={handleInputChange}
        handleFormSubmit={handleFormSubmit}
      />
    </>
  );
};

export default App;
