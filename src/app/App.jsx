import Router from "../api/routes";
import "../assets/components/style.css";
import data from "../api/portfolioData.json";
import AnimatedCursor from "../assets/components/AnimatedCursor";
import NavBar from "../components/nav/Nav";

const App = () => {
  return (
    <div className="App">
      <AnimatedCursor />
      <NavBar data={data.components.navbar} />
      <Router data={data} />
    </div>
  );
};

export default App;
