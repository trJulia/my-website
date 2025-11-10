import "./assets/styles/global.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar.jsx";
import About from "./pages/About.jsx";
import BeingEngaged from "./pages/BeingEngaged.jsx";
import Art from "./pages/Art.jsx";
import Writing from "./pages/Writing.jsx";
import Contact from "./pages/Contact.jsx";

export default function App() {
  return (
    <BrowserRouter>
      {/* Top header */}
      <header className="bg-brand-forest text-brand-cream text-center py-6 border-b-4 border-brand-cream">
        <h1 className="text-6xl sm:text-7xl font-extrabold tracking-tight">
          Julia Tretyakov
        </h1>
      </header>

      {/* Nav bar */}
      <Navbar />

      {/* Main page area */}
      <main className="bg-brand-cream min-h-screen px-6 py-10">
        <div className="max-w-5xl mx-auto">
          <Routes>
            <Route path="/" element={<About />} />
            <Route path="/being-engaged" element={<BeingEngaged />} />
            <Route path="/art" element={<Art />} />
            <Route path="/writing" element={<Writing />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
      </main>
    </BrowserRouter>
  );
}
