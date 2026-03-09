import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import Details from "./pages/details";
import Book from "./pages/book";
import Contact from "./pages/contact";
import Login from "./pages/login";
import AboutUs from "./pages/aboutus";
import Admin from "./pages/admin";
import Loginadmin from "./pages/loginadmin";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/details" element={<Details />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/book" element={<Book />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/admin-login" element={<Loginadmin />} />
      </Routes>
    </Router>
  );
}

export default App;