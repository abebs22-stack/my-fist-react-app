import "../CSS/Navbar.css"
import { Link } from "react-router"
export const Navbar = ()=>{
    // const headerStyles = {
    //     backgroundImage:url(`${backgroundImage}`),
    //     backgroundSize: "cover",
    //     backgroundPosition:"top center",
    //     height:"300px"
    // }
    return(
        <>
            <div>
                <Link to="/">Home</Link> 
                <Link to="/about">About</Link> 
                <Link to="/service">Service</Link> 
                <Link to="/contact">Contact</Link> 
            </div> 
        </>
    )
}