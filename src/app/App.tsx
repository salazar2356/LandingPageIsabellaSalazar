import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import bg from "../assets/bg.png";

import Home from "./Pages/Home/Home";
import Projects from "./Pages/Projects/Projects";
import Contact from "./Pages/Contact/Contact";

function Navigation() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="inline-flex items-center bg-white/10 backdrop-blur-md rounded-full p-1.5 border border-white/10">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;

        return (
          <button
            key={item.name}
            onClick={() => navigate(item.path)}
            className={`px-6 md:px-8 py-2 md:py-3 rounded-full text-white font-bold transition-all ${
              isActive ? "bg-white/20" : "hover:bg-white/10"
            }`}
          >
            {item.name}
          </button>
        );
      })}
    </nav>
  );
}

export default function App() {
  return (
    <div
      className="min-h-screen w-full bg-cover bg-center"
      style={{
        backgroundImage: `url(${bg})`,
      }}
    >
      <div className="relative z-10 min-h-screen">
        <Routes>
          <Route path="/" element={<Home navigation={<Navigation />} />} />
          <Route
            path="/projects"
            element={<Projects navigation={<Navigation />} />}
          />
          <Route
            path="/contact"
            element={<Contact navigation={<Navigation />} />}
          />
        </Routes>
      </div>
    </div>
  );
}