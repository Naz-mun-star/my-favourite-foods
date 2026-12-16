import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>My Favourite Foods</h2>

      <div>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/items">Foods</NavLink>
        <NavLink to="/about">About</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
