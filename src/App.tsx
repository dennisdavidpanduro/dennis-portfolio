import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import Profile from "./sections/Profile";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Profile />
      </main>
    </>
  );
}

export default App;
