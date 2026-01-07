import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

/* Task 1 – Pages */
import Home from "./pages/Home";
import Products from "./pages/Products";
import Services from "./pages/Services";
import Clients from "./pages/Clients";
import Portfolio from "./pages/Portfolio";

/* Other Tasks */
import Task2Counter from "./tasks/Task2Counter";
import Task3ThemeToggle from "./tasks/Task3ThemeToggle";
import Task4 from "./tasks/Task4";
import Task5 from "./tasks/Task5";

function App() {
  return (
    <BrowserRouter>
      {/* NAVIGATION */}
      <nav style={{ padding: "10px", backgroundColor: "#222" }}>
        {/* Task 1 Pages */}
        <Link style={linkStyle} to="/">Home</Link>
        <Link style={linkStyle} to="/products">Products</Link>
        <Link style={linkStyle} to="/services">Services</Link>
        <Link style={linkStyle} to="/clients">Clients</Link>
        <Link style={linkStyle} to="/portfolio">Portfolio</Link>

        <span style={{ color: "white", margin: "0 10px" }}>|</span>

        {/* Other Tasks */}
        <Link style={taskLinkStyle} to="/task2">Task 2</Link>
        <Link style={taskLinkStyle} to="/task3">Task 3</Link>
        <Link style={taskLinkStyle} to="/task4">Task 4</Link>
        <Link style={taskLinkStyle} to="/task5">Task 5</Link>
      </nav>

      {/* ROUTES */}
      <Routes>
        {/* Task 1 Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/services" element={<Services />} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/portfolio" element={<Portfolio />} />

        {/* Other Tasks */}
        <Route path="/task2" element={<Task2Counter />} />
        <Route path="/task3" element={<Task3ThemeToggle />} />
        <Route path="/task4" element={<Task4 />} />
        <Route path="/task5" element={<Task5 />} />
      </Routes>
    </BrowserRouter>
  );
}

/* Simple inline styles (no CSS dependency) */
const linkStyle = {
  color: "white",
  marginRight: "10px",
  textDecoration: "none",
};

const taskLinkStyle = {
  color: "yellow",
  marginRight: "10px",
  textDecoration: "none",
};

export default App;
