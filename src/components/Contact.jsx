import "../CSS/Contact.css"
import { Navbar } from "./navbar"
export const Contact =()=>{
    return(
        <>
            <Navbar/>
            <h1>You can contact me or send a message.</h1>
            <form>
                <label>Name</label><br />
                <input type="text" placeholder="what is your name" /><br />
                <label >Contact</label><br />
                <input type="text" placeholder="contact number"/><br />
                <label >Leave a massage below</label><br />
                <textarea name="" id=""></textarea><br />
                <button>Submit</button>
            </form>
        </>
    )
}