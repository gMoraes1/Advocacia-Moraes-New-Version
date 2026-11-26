import Header from "./components/Header/Header";
import WhatsAppButton from "./components/WhatsAppButton/WhatsAppButton";
import Hero from "./sections/Hero/Hero";
import About from "./sections/About/About";
import Services from "./sections/Services/Services";
import Faq from "./sections/Faq/Faq";
import Contact from "./sections/Contact/Contact";
import Footer from "./sections/Footer/Footer";

export default function App() {
  return (
    <>
      <Header />
      <main className="page">
        <Hero />
        <About />
        <Services />
        <Faq />
        <Contact />
        <Footer />
      </main>
      <WhatsAppButton />
    </>
  );
}
