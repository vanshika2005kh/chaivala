import { useEffect, useState } from "react";

const Footer=()=>{

//    [Task 1=]

// const [hide,setHide]=useState("")


// function show(){
//     setHide("Hello")
// }
// function change(){
//     setHide("")
   
// }
function sub()
{
   // alert("hello")
}
useEffect(()=>{
    sub()

// console.log("sana")
// alert("vanshika")




},[]);






    return(
        <div className="bg-yellow-400">
         <p className="text-fuchsia-700 text-3xl font-mono ">Footer file</p>
         {/* <input type="text" value={hide}/>
        <button onClick={show}>Show</button>
        <button onClick={change}>Hide</button> */}
    
        

        </div>
    );
}
export default Footer;