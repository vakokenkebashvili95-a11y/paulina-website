import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Blog from './pages/Blog';
import About from './pages/About';
import Newsletter from './pages/Newsletter';



function App() {


  return (
    <>
    <Router>
      <Menu/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/blog' element={<Blog/>}/>
        <Route path='/about' element={<About/>}/>
         <Route path='/Newsletter' element={<Newsletter/>}/>


      </Routes>
    </Router>




    </>
  )
}

export default App


