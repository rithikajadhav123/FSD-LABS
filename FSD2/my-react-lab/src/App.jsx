import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-container">

        {/* Title */}
        <h1 className="title">Lab 02: React Navigation</h1>
        <p className="subtitle">
          Switch between components using React Router
        </p>

        {/* Navigation Buttons */}
        <div className="nav-buttons">
          <Link to="/">
            <button className="btn home-btn">Home</button>
          </Link>

          <Link to="/about">
            <button className="btn about-btn">About</button>
          </Link>

          <Link to="/contact">
            <button className="btn contact-btn">Contact</button>
          </Link>
        </div>

        {/* Task Box */}
        <div className="task-box">
          <strong>Lab Task:</strong> Click the buttons above. Notice how the URL
          changes without the page refreshing.
        </div>

        {/* Page Content */}
        <div className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>

        {/* Concept Section */}
        <div className="concept">
          <h4>Quick Concept Recap:</h4>
          <ul>
            <li>
              <strong>BrowserRouter:</strong> Keeps your UI in sync with the URL.
            </li>
            <li>
              <strong>Routes & Route:</strong> Map a path to a component.
            </li>
            <li>
              <strong>Link:</strong> Used instead of &lt;a&gt; to prevent page reload.
            </li>
          </ul>
        </div>

      </div>
    </BrowserRouter>
  );
}