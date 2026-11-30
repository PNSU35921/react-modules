import "./App.css";
import FAQ from "./component/FAQ.jsx";
import Footer from "./component/Footer.jsx";
import Header from "./component/Header.jsx";
import MainContent from "./component/MainContent.jsx";
import ProductSection from "./component/ProductSection.jsx";

function App() {
  return (
    <div>
      <Header />
      <MainContent />
      <ProductSection />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;
