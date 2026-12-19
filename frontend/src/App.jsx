import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/customer/Home";
import Movies from "./pages/customer/Movies";
import MovieDetails from "./pages/customer/MovieDetails";
import Cinemas from "./pages/customer/Cinemas";
import Contact from "./pages/customer/Contact";
import SeatSelection from "./pages/customer/SeatSelection";
import Checkout from "./pages/customer/Checkout";

import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminMovies from "./pages/admin/AdminMovies";
import AdminCinemas from "./pages/admin/AdminCinemas";
import AdminShows from "./pages/admin/AdminShows";
import ProtectedAdminRoute from "./pages/admin/ProtectedAdminRoute";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* Customer Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/movies/:id" element={<MovieDetails />} />
        <Route path="/cinemas" element={<Cinemas />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/seats" element={<SeatSelection />} />
        <Route path="/checkout" element={<Checkout />} />

        {/* Admin Login */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Protected Admin Pages */}
        <Route element={<ProtectedAdminRoute />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/movies" element={<AdminMovies />} />
          <Route path="/admin/cinemas" element={<AdminCinemas />} />
          <Route path="/admin/shows" element={<AdminShows />} />
        </Route>
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;