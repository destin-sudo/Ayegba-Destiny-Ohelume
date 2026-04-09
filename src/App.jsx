import './App.css';
import Navbar from './layout/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Footer from './layout/Footer';
function App() {
  return(
    <div>
      <Navbar/>
      <Hero/>
      <About/>
      <Footer/>
    </div>
  );
}
export default App;