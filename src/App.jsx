import Navbar from "./Component/Navbar";
import Counter from "./Component/Counter";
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