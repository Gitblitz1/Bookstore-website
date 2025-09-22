import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Catalogue from "./pages/Catalogue";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  return (
    <Router>
      {/* Page Wrapper */}
      <div className="flex flex-col min-h-screen">
        {/* NAVBAR */}
        <nav className="bg-purple-700 text-white px-6 py-4 flex justify-between items-center shadow-md">
          <h1 className="text-xl font-bold">📚 Online Book Store</h1>
          <div className="flex gap-4">
            <Link
              to="/"
              className="px-4 py-2 bg-white text-purple-700 rounded-lg font-medium hover:bg-gray-100 transition"
            >
              Home
            </Link>
            <Link
              to="/catalogue"
              className="px-4 py-2 bg-white text-purple-700 rounded-lg font-medium hover:bg-gray-100 transition"
            >
              Catalogue
            </Link>
            <Link
              to="/login"
              className="px-4 py-2 bg-white text-purple-700 rounded-lg font-medium hover:bg-gray-100 transition"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="px-4 py-2 bg-white text-purple-700 rounded-lg font-medium hover:bg-gray-100 transition"
            >
              Register
            </Link>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalogue" element={<Catalogue />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </main>

        {/* FOOTER */}
        <footer className="bg-gray-900 text-gray-300 py-6 text-center">
          <p>© 2025 Online Book Store</p>
          <p className="mt-2 text-sm">
            Made with <span className="text-red-500">❤️</span> by{" "}
            <span className="font-semibold text-white">Asif Jamil Ahmad</span>
          </p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
