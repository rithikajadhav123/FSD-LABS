import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ textAlign: "center", margin: "20px" }}>
      <Link to="/" style={{ marginRight: "20px" }}>Home</Link>
      <Link to="/about">About</Link>
    </nav>
  );
}

export default Navbar;