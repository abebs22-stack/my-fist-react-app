import {useEffect, useState} from "React";

export const Counter =()=>{
    const [count,setCount] = useState(0);

    useEffect(()=>{
        document.title = `Counting: ${count}`
        let timer = setInterval(()=>{
            setCount(count +1)
        },2000);
        return ()=>clearInterval(timer);
    },[count])

    return(
        <>
            <h2>Counter</h2>
            <p>{`counting: ${count}`}</p>    
        </>
    )
} 