import { useState } from "react"



const Reactformhandling = () => {
  const [text,setText]=useState({username:"",useremail:"",userage:""});
  const [arr,setArr]=useState([])


  const handletext=(e)=>{

    const copy = {...text,[e.target.name]:e.target.value}
    setText(copy)

  }


  const handlesubmit=(e)=>{
    e.preventDefault();
    const one={id:Date.now,username:text.username}
    setArr(one)
    }



  return (

    <>

    <from>
      <input type="text" placeholder="Enter a Name" name="username" onChange={handletext} value={text.username}/>
      <input type="text" placeholder="Enter a email" name="useremail" onChange={handletext} value={text.useremail}/>
      <input type="text" placeholder="Enter a age" name="userage" onChange={handletext} value={text.userage}/>
      <button onClick={handlesumbit}>submit</button>
    </from>
    
    </>
   
  )
};

export default Reactformhandling