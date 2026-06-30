import './index.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Services from './components/Services';
import Team from './components/Team';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div style={{ width: '100%', minHeight: '100vh', background: '#0f0f0f', overflowX: 'hidden' }}>
      <Navbar />
      <main style={{ width: '100%' }}>
        <Hero />
        <Stats />
        <Services />
        <Team />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
