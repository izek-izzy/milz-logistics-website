import { useEffect } from "react";
import { BrowserRouter, Link, Route, Routes, useLocation } from "react-router-dom";
import About from "./components/About.jsx";
import BorderCoverage from "./components/BorderCoverage.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./components/Hero.jsx";
import Industries from "./components/Industries.jsx";
import Navbar from "./components/Navbar.jsx";
import Services from "./components/Services.jsx";
import WhatsAppButton from "./components/WhatsAppButton.jsx";
import HomePage from "./pages/HomePage.jsx";

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const pageTitle = {
      "/": "Home",
      "/about": "About",
      "/services": "Services",
      "/borders": "Border Coverage",
      "/industries": "Industries",
      "/contact": "Contact",
    }[pathname] ?? "Page not found";
    document.title = `${pageTitle} | Milz Logistics Limited`;

    if (hash) {
      requestAnimationFrame(() => {
        document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({
          behavior: "smooth",
        });
      });
      return;
    }

    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function NotFound() {
  return (
    <section className="section-space min-h-[55vh] bg-slate-50">
      <div className="section-wrap">
        <span className="eyebrow">Page not found</span>
        <h1 className="section-title mt-4">This route isn’t on our map.</h1>
        <p className="mt-4 max-w-xl leading-7 text-slate-600">
          The page may have moved. Head home or contact us and we’ll help you find your way.
        </p>
        <Link
          to="/"
          className="mt-7 inline-flex rounded-lg bg-amber-400 px-5 py-3 font-extrabold text-navy-950 hover:bg-amber-300"
        >
          Return home
        </Link>
      </div>
    </section>
  );
}

function SiteLayout() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only z-[100] rounded-md bg-amber-400 px-4 py-2 text-navy-950 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <ScrollToTop />
      <Navbar />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/borders" element={<BorderCoverage />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <SiteLayout />
    </BrowserRouter>
  );
}
