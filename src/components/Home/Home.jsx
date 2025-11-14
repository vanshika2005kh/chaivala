import { use, useState } from "react";

const Home=()=>{

  const [acc,setAcc]=useState(0);

  console.log(acc)

  const[bol,setBol]=useState(false);
  console.log(bol)

  const [fol,setFol]=useState(10.2);
  console.log(fol)

 const [str,setStr]=useState("sana")

const [name,setName]=useState("vanshika")

const [count,setCount]=useState(0);


function add() {

  alert("add clicked")
  setCount(count+1)
  setAcc(100)
  setBol(true)
  setFol(11.2)
  setStr("laiya")
   
    
}
function sub(){
  alert("sub clicked")
  setCount(count-1)
}
function sr()
{
  setName( name +" khairkar")
}

    return(
     <div className="">
     <p className="text-3xl"> HOME PAGE</p> 

     <input type="text" value={acc} />
     <input type="text" value={bol} />
     <input type="text" value={fol} />
     <input type="text" value={str} /> 
     <button onClick={add}>click</button>
      <input type="text" value={count} />
    
     <button onClick={add}>+1</button>
     <button onClick={sub}>-1</button> 
     <input type="text" value={name}/>
     <button onClick={sr}> click</button>
     </div>
    );
  }
  

export default Home;