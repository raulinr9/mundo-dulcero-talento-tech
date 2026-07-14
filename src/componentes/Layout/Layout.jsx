import Header from './Header/Header';
import Footer from './Footer/Footer'; // <-- ¡Aquí estaba el detalle! Sin las llaves { }

export function Layout({ children, setVistaActual }) {
  return (
    <>
      <Header setVistaActual={setVistaActual} />
      <main>{children}</main>
      <Footer />
    </>
  );
}