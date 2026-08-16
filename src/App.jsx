import Navbar from "./Navbar";
import Counter from "./Counter";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Navbar />

      <main>
        <Counter />
      </main>
    </div>
  );
}

export default App;