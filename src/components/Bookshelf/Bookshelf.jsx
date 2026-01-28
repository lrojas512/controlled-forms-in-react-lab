
const Bookshelf = ({ books, newBook, handleInputChange, handleFormSubmit }) => {
    return (
<div className="bookshelfDiv">
  <div className="formDiv">
    <h3>Add a Book</h3>
    {/* Form will go here */}
    <form onSubmit={handleFormSubmit}>
    <label htmlFor="title">Title:</label>
      <input
        type="text"
        name="title"
        value={newBook.title}
        onChange={handleInputChange}
      />
      <label htmlFor="author">Author:</label>
      <input
        type="text"
        name="author"
        value={newBook.author}
        onChange={handleInputChange}
      />
      <button type="submit">Add Book</button>
    </form>
  </div>
  <div className="bookCardsDiv">{
  /* Book cards will display here */
    books.map((book, index) => (
      <div key={index} className="bookCard">
        <h4>{book.title}</h4>
        <p>{book.author}</p>
      </div>
    ))
  }</div>
</div>
    );
};

export default Bookshelf;