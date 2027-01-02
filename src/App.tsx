import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import Profile from "./sections/Profile";
import Projects from "./sections/Projects";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Profile />
        <Projects />
      </main>
    </>
  );
}

export default App;
