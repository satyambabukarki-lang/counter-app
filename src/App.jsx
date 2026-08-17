// import Navbar from "./Component/Navbar";
// import Counter from "./Component/Counter";
import Card from "./Component/Card";
import "./App.css";

import mountain from "./assets/myphoto.jpg";
import harryPotter from "./assets/harry-potter.jpg";

function App() {
  return (
    <div className="app">
      <main>
        <Card
          image={mountain}
          title="Beautiful Mountain"
          description="Explore the beauty of nature and discover amazing places around the world."
        />

        <Card
          image={harryPotter}
          title="Harry Potter"
          description="Enter the magical world of Harry Potter and explore Hogwarts."
        />
      </main>
    </div>
  );
}

export default App;
