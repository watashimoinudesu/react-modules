import "./App.css";
import { Header } from "./components/Header";
import { MainContent } from "./components/MainContent";
import { ProductSection } from "./components/ProductSection";
import { FAQ } from "./components/FAQ";
import { Footer } from "./components/Footer";

function App() {
  return (
    <>
      <Header />
      <MainContent />
      <ProductSection />
      <FAQ />
      <Footer />
    </>
  );
}

export default App;
