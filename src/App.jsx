
import Footer from './Footer/Footer';
import Header from './Header/Header';
import About from './About/About';
import Vgallery from './components/Vgallery/Vgallery';
import Contactpage from './components/Contactpage/Contactpage';
 import Home from './Home/Home';
import { Route, Routes } from 'react-router-dom';

function App() {
  return (
  

    
    <div className="App">
       <Header/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/contact" element={<Contactpage/>}/>
        <Route path="/Vgallery" element={<Vgallery/>}/>
        {/* <Route path="/" element={<Home/>}/> */}

      </Routes>

     
      {/* <About /> */}
      
      {/* <Home/> */}
      {/* <Footer /> */}
      {/* <Vgallery/> */}
      <Contactpage/>




    </div>
  );
}

export default App;
