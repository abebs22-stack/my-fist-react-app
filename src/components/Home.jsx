import "../CSS/Home.css"
import { Navbar } from "./navbar"
export const Home =()=>{
    return(
        <>
            <Navbar/>
            <h1>Welcome to my landing page</h1>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Laboriosam mollitia enim id fugiat obcaecati praesentium itaque tempora qui veritatis, doloremque commodi blanditiis, odit aspernatur? Totam officia a eligendi blanditiis consequuntur.</p>
            <button>click me</button>
            <br />
            <div id="main-container">
                <header>
                    Flex like a boox
                </header>
                <br />
                <nav>
                    <a href="">link1</a>
                    <a href="">link2</a>
                    <a href="">link3</a>
                    <a href="">link4</a>
                </nav>
                <div id="row">
                    <div id="sidea">
                        side a
                    </div>
                    <div id="sideb">
                        side b
                    </div>
                </div>
                
            </div>
        </>
    )
}