// import "./akasha.css"
// import Calculator from "./Calculater";
// import FormApp from "./FormApp";
// import Crud from "./crud";

///20-1-2026
import { Routes,Route,Link } from "react-router-dom";
import Home from "./pages/Homee";
import Contact from "./pages/Contact";
import About from "./pages/About";
function App(){

  

  return(
    <>
      {/* <Calculator></Calculator> */}
      {/* <FormApp></FormApp> */}
      {/* <Crud></Crud> */}
<nav>
  <Link to="/" >Home</Link>
  <Link to="/about" >About</Link>
  <Link to="/contact" >Contact</Link>

</nav>

<Routes>
 
 <Route path="/" element={<Home></Home>} > </Route>
 <Route path="/About" element={<About></About>} > </Route>

 <Route path="/Contact" element={<Contact></Contact>} > </Route>
</Routes>

    </>
  )

  
}
export default App;