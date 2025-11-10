import "./assets/styles/global.css";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar.jsx";
import About from "./pages/About.jsx";
import BeingEngaged from "./pages/BeingEngaged.jsx";
import Art from "./pages/Art.jsx";
import Writing from "./pages/Writing.jsx";
import Contact from "./pages/Contact.jsx";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-brand-cream">
      {/* === FOREST HEADER === */}
      <header className="bg-brand-forest text-brand-cream py-8 border-b-4 border-brand-cream shadow-md">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-center">
          Julia Tretyakov
        </h1>
      </header>

      {/* === NAVIGATION BAR (Emerald) === */}
      <nav className="bg-brand-emerald shadow-md border-b border-brand-cream">
        <Navbar />
      </nav>

      {/* === MAIN CONTENT === */}
      <main className="flex-grow max-w-6xl mx-auto px-6 py-10 text-brand-ink">
        <Routes>
          <Route path="/" element={<About />} />
          <Route path="/being-engaged" element={<BeingEngaged />} />
          <Route path="/art" element={<Art />} />
          <Route path="/writing" element={<Writing />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
    </div>
  );
}
