import { Routes, Route } from 'react-router-dom'; // No more 'Router' here
import Home from './pages/Home';
import Header from './components/Header';
import PreviewHeader from './components/Home/PreviewHeader';
import Gallery from './pages/About/Gallery';
import About_us from './pages/About/About_us';
import './App.css';
import Brightroom from './pages/Facilities/Brightroom';
import Lab from './pages/Facilities/Lab';
import Contact from './pages/Contact';
import Blog from './pages/Blog';
import Alumni from './pages/Alumni';
import Admission from './pages/Admission';
function App() {
  return (
    <>
      <PreviewHeader />
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/about" element={<About_us />} />
        <Route path='/brightroom' element={<Brightroom/>}/>
         <Route path='/Lab' element={<Lab/>}/>
         <Route path='/contact' element={<Contact/>}/>
         <Route path='/blog' element={<Blog/>}/>
         <Route path='/alumni' element={<Alumni/>}/>
         <Route path='/admission' element={<Admission/>}/>
      </Routes>
    </>
  );
}

export default App;