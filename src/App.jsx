import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import ManageBooks from "./pages/ManageBooks";
import IssueBooks from "./pages/IssueBooks";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

function Layout({ isLoggedIn, children }) {
  const location = useLocation();

  // Check if current page is login or signup
  const isAuthPage =
    location.pathname === "/" || location.pathname === "/signup";

  return (
    <div
      className={
        isAuthPage
          ? "min-vh-100 d-flex justify-content-center align-items-center bg-light"
          : "min-vh-100 bg-secondary-subtle"
      }
    >
      {isLoggedIn && !isAuthPage && <Navbar />}

      <div className={isAuthPage ? "w-100" : "container py-4"}>
        {children}
      </div>
    </div>
  );
}

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem("loggedInUser");
    setIsLoggedIn(!!user);
  }, []);

  return (
    <BrowserRouter>
      <Layout isLoggedIn={isLoggedIn}>
        <Routes>
          <Route path="/" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
          <Route path="/signup" element={<Signup />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/manage-books"
            element={
              <ProtectedRoute>
                <ManageBooks />
              </ProtectedRoute>
            }
          />

          <Route
            path="/issue-book"
            element={
              <ProtectedRoute>
                <IssueBooks />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
