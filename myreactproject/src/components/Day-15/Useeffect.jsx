import { useState } from "react"
const Useeffect =()=>{
const [timer,setTimer]=useState(0)

const click =()=>{
    setInterval(()=>{



        setTimer((p)=>p+1)
    },1000)
    




}





return(<>
<h1>{timer}</h1>
<button onClick={click}>count</button>


</>)

}
export default Useeffect