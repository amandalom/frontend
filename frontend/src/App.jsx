import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Checker from "./pages/Checker.jsx";
import Blog from "./pages/Blog.jsx";
import BlogPost from "./pages/BlogPost.jsx";
import { BalanceProvider } from "./context/BalanceContext.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";

export default function App() {
  return (
    <AuthProvider>
      <BalanceProvider>
        <div className="min-h-screen bg-ink text-paper flex flex-col">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/checker" element={<Checker />} />
              <Route path="/reports" element={<Blog />} />
              <Route path="/reports/:slug" element={<BlogPost />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BalanceProvider>
    </AuthProvider>
  );
}
