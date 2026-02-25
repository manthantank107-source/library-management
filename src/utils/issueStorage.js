const ISSUE_KEY = "issuedBooks";

export const getIssuedBooks = () => {
  return JSON.parse(localStorage.getItem(ISSUE_KEY)) || [];
};

export const issueBook = (book) => {
  const books = getIssuedBooks();
  books.push(book);
  localStorage.setItem(ISSUE_KEY, JSON.stringify(books));
};

export const returnBook = (id) => {
  let books = getIssuedBooks();
  books = books.filter(book => book.id !== id);
  localStorage.setItem(ISSUE_KEY, JSON.stringify(books));
};
