import Cart from "./Cart";
import List from "./List";

function Navbar() {
  return (
    <nav>
      <span className="logo">
        <a href="/">ShopUI</a>
      </span>
      <List />
      <Cart />
    </nav>
  );
}

export default Navbar;
