export const MyName = () =>{
    const person = {
        name:"justice abebrese",
        age:25,
        contact:"0202541999",
    };
    const world = () =>{
        alert("hello world");
    };
    return (
        <>
            <h1>My Name</h1>
            <p>My name is {person.name}</p>
            <p>what is 2 + 2 = {2 + 2}</p>
            <button onClick={world}>click me</button>
        </>
    )
};