const BOOK_KEY = "books";

export const getBooks = () => {
  return JSON.parse(localStorage.getItem(BOOK_KEY)) || [];
};

export const saveBooks = (books) => {
  localStorage.setItem(BOOK_KEY, JSON.stringify(books));
};

export const addBook = (book) => {
  const books = getBooks();
  books.push(book);
  saveBooks(books);
};

export const deleteBook = (id) => {
  let books = getBooks();
  books = books.filter(book => book.id !== id);
  saveBooks(books);
};
export const updateBook = (id, updatedBook) => {
  let books = getBooks();

  books = books.map(book =>
    book.id === id ? updatedBook : book
  );

  saveBooks(books);
};
