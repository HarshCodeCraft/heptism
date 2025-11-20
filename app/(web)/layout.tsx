import Footer from "../components/Web/Footer";
import Header from "../components/Web/Header";


export default function WebLayout({ children }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}
