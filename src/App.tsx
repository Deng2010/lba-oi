import { Navbar } from './sections/Navbar';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Contests } from './sections/Contests';
import { Members } from './sections/Members';
import { Problems } from './sections/Problems';
import { Join } from './sections/Join';
import { Footer } from './sections/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#020617]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Contests />
        <Members />
        <Problems />
        <Join />
      </main>
      <Footer />
    </div>
  );
}

export default App;
