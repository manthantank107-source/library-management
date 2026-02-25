import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { getBooks } from "../utils/bookStorage";
import { getIssuedBooks } from "../utils/issueStorage";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

function Dashboard() {
  const location = useLocation();

  const [stats, setStats] = useState({
    totalBooks: 0,
    issuedBooks: 0,
    availableBooks: 0,
  });

  const loadStats = () => {
    const books = getBooks() || [];
    const issued = getIssuedBooks() || [];

    const totalBooks = books.reduce(
      (sum, book) => sum + Number(book.quantity || 0),
      0
    );

    const availableBooks = books.reduce(
      (sum, book) => sum + Number(book.available || 0),
      0
    );

    const issuedBooks = issued.length;

    setStats({
      totalBooks,
      issuedBooks,
      availableBooks,
    });
  };

  useEffect(() => {
    loadStats();
  }, [location]);

  const chartData = [
    { name: "Total", value: stats.totalBooks },
    { name: "Issued", value: stats.issuedBooks },
    { name: "Available", value: stats.availableBooks },
  ];

  return (
    <div className="container py-4">
      <h2 className="mb-4 fw-bold text-center">Library Dashboard</h2>

      {/* Stats Cards */}
      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <div className="card shadow border-0 text-white bg-primary h-100">
            <div className="card-body text-center">
              <h5 className="card-title">Total Books</h5>
              <h2 className="fw-bold">{stats.totalBooks}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow border-0 text-white bg-danger h-100">
            <div className="card-body text-center">
              <h5 className="card-title">Issued Books</h5>
              <h2 className="fw-bold">{stats.issuedBooks}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow border-0 text-white bg-success h-100">
            <div className="card-body text-center">
              <h5 className="card-title">Available Books</h5>
              <h2 className="fw-bold">{stats.availableBooks}</h2>
            </div>
          </div>
        </div>
      </div>

      {/* Chart Section */}
      <div className="card shadow border-0">
        <div className="card-body">
          <h5 className="card-title mb-3 text-center">Library Statistics</h5>

          <ResponsiveContainer width="80%" height={250}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#2d6efd" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
