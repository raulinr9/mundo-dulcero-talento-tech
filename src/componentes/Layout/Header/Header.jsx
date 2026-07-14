import Navbar from './Navbar';

function Header({ setVistaActual }) {
  return (
    <header>
      <Navbar setVistaActual={setVistaActual} />
    </header>
  );
}

export default Header;
