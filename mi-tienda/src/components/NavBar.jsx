import CartWidget from "./CartWidget";

function NavBar() {
  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="logo">🧢 MiTienda</div>

      {/* Enlaces de navegación */}
      <ul className="nav-links">
        <li><a href="#">Inicio</a></li>
        <li><a href="#">Productos</a></li>
        <li><a href="#">Contacto</a></li>
      </ul>

      {/* Widget del carrito */}
      <CartWidget />
    </nav>
  );
}

export default NavBar;
