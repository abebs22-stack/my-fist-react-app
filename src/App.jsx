import { Home } from "./components/Home.jsx";
import { About } from "./components/About.jsx";
import { Contact } from "./components/Contact.jsx";
import { BrowserRouter,Routes,Route } from "react-router";
import { Service } from "./components/Service.jsx";
import { Timer } from "./timer/Timer.jsx";
import { Counter } from "./timer/counter.jsx";
import { Users } from "./uuser/Users.jsx";
export const Apps = () =>{
  return(
    <>
      <Users/>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/contact" element={<Contact/>}/>
          <Route path="/service" element={<Service/>}/>
        </Routes>
      </BrowserRouter>
      <Timer/>
      <Counter/>
    </>
  )
};