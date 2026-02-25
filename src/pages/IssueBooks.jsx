import { useEffect, useState } from "react";

function IssueBook() {
  const [books, setBooks] = useState([]);
  const [issuedBooks, setIssuedBooks] = useState([]);
  const [student, setStudent] = useState("");
  const [selectedBook, setSelectedBook] = useState("");
  const [issueDate, setIssueDate] = useState("");
  const [returnDate, setReturnDate] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    const storedBooks = JSON.parse(localStorage.getItem("books")) || [];
    const storedIssued = JSON.parse(localStorage.getItem("issuedBooks")) || [];
    setBooks(storedBooks);
    setIssuedBooks(storedIssued);
  };

  const issueBook = (e) => {
    e.preventDefault();

    if (!student || !selectedBook || !issueDate || !returnDate) {
      alert("Please fill all fields");
      return;
    }

    const storedBooks = JSON.parse(localStorage.getItem("books")) || [];
    const storedIssued = JSON.parse(localStorage.getItem("issuedBooks")) || [];

    const bookIndex = storedBooks.findIndex(
      (b) => b.id === Number(selectedBook)
    );

    if (bookIndex === -1) {
      alert("Book not found");
      return;
    }

    if (storedBooks[bookIndex].available <= 0) {
      alert("Book Out Of Stock");
      return;
    }

    // Reduce stock
    storedBooks[bookIndex].available -= 1;

    const newIssue = {
      id: Date.now(),
      student,
      bookId: Number(selectedBook),
      issueDate,
      returnDate,
    };

    const updatedIssued = [...storedIssued, newIssue];

    localStorage.setItem("books", JSON.stringify(storedBooks));
    localStorage.setItem("issuedBooks", JSON.stringify(updatedIssued));

    setBooks(storedBooks);
    setIssuedBooks(updatedIssued);

    setStudent("");
    setSelectedBook("");
    setIssueDate("");
    setReturnDate("");
  };

  const returnBook = (id) => {
    const storedBooks = JSON.parse(localStorage.getItem("books")) || [];
    const storedIssued = JSON.parse(localStorage.getItem("issuedBooks")) || [];

    const returnedItem = storedIssued.find((item) => item.id === id);
    if (!returnedItem) return;

    const bookIndex = storedBooks.findIndex(
      (b) => b.id === returnedItem.bookId
    );

    if (bookIndex !== -1) {
      storedBooks[bookIndex].available += 1;
    }

    const updatedIssued = storedIssued.filter(
      (item) => item.id !== id
    );

    localStorage.setItem("books", JSON.stringify(storedBooks));
    localStorage.setItem("issuedBooks", JSON.stringify(updatedIssued));

    setBooks(storedBooks);
    setIssuedBooks(updatedIssued);
  };

  return (
    <div className="container py-4">
      <h2 className="text-center fw-bold mb-4">Issue Book</h2>

      {/* Issue Form Card */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h5 className="card-title mb-3">Issue New Book</h5>

          <form onSubmit={issueBook}>
            <div className="row g-3">

              <div className="col-md-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Student Name"
                  value={student}
                  onChange={(e) => setStudent(e.target.value)}
                />
              </div>

              <div className="col-md-3">
                <select
                  className="form-select"
                  value={selectedBook}
                  onChange={(e) => setSelectedBook(e.target.value)}
                >
                  <option value="">Select Book</option>
                  {books
                    .filter((book) => book.available > 0)
                    .map((book) => (
                      <option key={book.id} value={book.id}>
                        {book.title}
                      </option>
                    ))}
                </select>
              </div>

              <div className="col-md-2">
                <input
                  type="date"
                  className="form-control"
                  value={issueDate}
                  onChange={(e) => setIssueDate(e.target.value)}
                />
              </div>

              <div className="col-md-2">
                <input
                  type="date"
                  className="form-control"
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                />
              </div>

              <div className="col-md-2 d-grid">
                <button type="submit" className="btn btn-primary">
                  Issue
                </button>
              </div>

            </div>
          </form>
        </div>
      </div>

      {/* Issued Books Table */}
      <div className="card shadow-sm">
        <div className="card-body">
          <h5 className="card-title mb-3">Issued Books List</h5>

          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>Student</th>
                  <th>Book</th>
                  <th>Issue Date</th>
                  <th>Return Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {issuedBooks.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="text-center text-muted">
                      No books issued yet.
                    </td>
                  </tr>
                ) : (
                  issuedBooks.map((item) => {
                    const book = books.find(
                      (b) => b.id === item.bookId
                    );

                    const today = new Date();
                    const dueDate = new Date(item.returnDate);

                    const isOverdue = today > dueDate;

                    return (
                      <tr key={item.id}>
                        <td>{item.student}</td>
                        <td>{book?.title || "Book Deleted"}</td>
                        <td>{item.issueDate}</td>
                        <td>{item.returnDate}</td>

                        <td>
                          {isOverdue ? (
                            <span className="badge bg-danger">
                              Overdue
                            </span>
                          ) : (
                            <span className="badge bg-success">
                              Active
                            </span>
                          )}
                        </td>

                        <td>
                          <button
                            className="btn btn-sm btn-outline-success"
                            onClick={() => returnBook(item.id)}
                          >
                            Return
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </div>
  );
}

export default IssueBook;
