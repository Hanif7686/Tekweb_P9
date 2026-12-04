import "./App.css";
import Header from "./Header";
import About from "./About";
import Projects from "./Projects";

function App() {
  return (
    <main className="portfolio">
      <Header />
      <div className="content-grid">
        <About />
        <Projects />
      </div>
      <footer className="footer">Nyoba aja</footer>
    </main>
  );
}

export default App;
