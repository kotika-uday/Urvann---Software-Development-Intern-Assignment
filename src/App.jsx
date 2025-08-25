import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { ShoppingBagIcon, Settings2Icon, LogOutIcon, MenuIcon, XIcon } from "lucide-react";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider, useAuth } from "./contexts/AuthContext";

// Direct imports (no lazy)
import Catalog from "./pages/Catalog";
import Admin from "./pages/Admin";
import Login from "./pages/Login";

const Navigation = () => {
  const { authState, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  return (
    <header className="bg-green-700 text-white shadow-md relative z-30">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold flex items-center gap-2">
          <span>Urvann Plant Store</span>
        </Link>

        {/* Mobile menu button */}
        <button
          className="md:hidden focus:outline-none z-40"
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <XIcon size={24} /> : <MenuIcon size={24} />}
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:block">
          <ul className="flex space-x-6">
            <li>
              <Link to="/" className="hover:text-green-200 flex items-center gap-1">
                <ShoppingBagIcon size={18} />
                <span>Shop</span>
              </Link>
            </li>
            {authState.isAuthenticated ? (
              <>
                <li>
                  <Link to="/admin" className="hover:text-green-200 flex items-center gap-1">
                    <Settings2Icon size={18} />
                    <span>Admin</span>
                  </Link>
                </li>
                <li>
                  <button
                    onClick={logout}
                    className="hover:text-green-200 flex items-center gap-1"
                  >
                    <LogOutIcon size={18} />
                    <span>Logout</span>
                  </button>
                </li>
              </>
            ) : (
              <li>
                <Link to="/login" className="hover:text-green-200 flex items-center gap-1">
                  <Settings2Icon size={18} />
                  <span>Admin Login</span>
                </Link>
              </li>
            )}
          </ul>
        </nav>
      </div>

      {/* Mobile Navigation - Side drawer */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-green-700 shadow-lg transform transition-transform duration-300 ease-in-out md:hidden ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex justify-end p-4">
          <button
            onClick={toggleMobileMenu}
            className="text-white hover:text-green-200"
            aria-label="Close menu"
          >
            <XIcon size={24} />
          </button>
        </div>
        <div className="px-4 py-2">
          <ul className="flex flex-col space-y-4">
            <li>
              <Link
                to="/"
                className="hover:text-green-200 flex items-center gap-2 py-2 text-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                <ShoppingBagIcon size={20} />
                <span>Shop</span>
              </Link>
            </li>
            {authState.isAuthenticated ? (
              <>
                <li>
                  <Link
                    to="/admin"
                    className="hover:text-green-200 flex items-center gap-2 py-2 text-lg"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Settings2Icon size={20} />
                    <span>Admin</span>
                  </Link>
                </li>
                <li>
                  <button
                    onClick={() => {
                      logout();
                      setMobileMenuOpen(false);
                    }}
                    className="hover:text-green-200 flex items-center gap-2 py-2 w-full text-left text-lg"
                  >
                    <LogOutIcon size={20} />
                    <span>Logout</span>
                  </button>
                </li>
              </>
            ) : (
              <li>
                <Link
                  to="/login"
                  className="hover:text-green-200 flex items-center gap-2 py-2 text-lg"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Settings2Icon size={20} />
                  <span>Admin Login</span>
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>

      {/* Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={toggleMobileMenu}
        ></div>
      )}
    </header>
  );
};

const AppContent = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navigation />
      <main className="flex-grow container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Catalog />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <Admin />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
      <footer className="bg-green-800 text-white py-6">
        <div className="container mx-auto px-4 text-center">
          <p>© 2023 Urvann Plant Store. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}
