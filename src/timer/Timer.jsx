import { useEffect,useState } from "react";


export const Timer =()=>{
    useEffect(() =>{
        //  this is for setInterval timer....
        const timer = setInterval(()=>{
            console.log("this is setTimeout")
            },3000);
        return ()=> clearInterval(timer);
        
        // this is for setTimeout timer........
        // const timer = setTimeout(()=>{
        //     alert("this is setTimeout")
        // },3000)
        // return ()=>cleartimeout(timer);
    })
}