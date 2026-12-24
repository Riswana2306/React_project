// // Task - 01
// import { useState } from "react";

// const App = ()=>{

//   const [fruits, setFruits] = useState(["Apple", "Mango", "Banana"]);

// const add = ()=>{
//   const copy = [...fruits , "orange"]
// //   setFruits(copy)

//   setFruits((P)=>[...P,"ORANGE"])

// }

// const update =()=>{
//   const copy = [...fruits]
//   // const updatedate =copy.map((e,i)=>i==0?"orange":e)
//   // setFruits(updatedate);

//   setFruits((p)=>copy.map((e,i)=>i==1?"orange":e))
// }
// const deletedata = ()=>{
//   const copy = [...fruits]
//   // const deletename = copy.filter((e,i)=>i!==2)
//   // setFruits(deletename);

//   setFruits((p)=>copy.filter((e,i)=>i!==2))
// }
// const count =()=>{
//   const copy=[...fruits]

// }





//   return(<>

//   <div>
//     {fruits.map((e,i)=>(
//       <div key={i}>
//         <p>{e}</p>
//       </div>
//     ))}
//   </div>
// {/* 
//   <button onClick = {add}>add</button> */}
//   <button onClick = {update}>update</button>
//   <button onClick = {deletedata}>delete</button>
//   <button onClick = {count}>count</button>
  


  

  
//   </>)

// }
// export default App;

// Task - 02 


// import { useState } from "react";
// const App = () => {

//   const [numbers, setNumbers] = useState([
//   10, 20, 30, 40, 50
// ]);

// const add =()=>{
//   const copy = [...numbers,60]
//   // setNumbers(copy)
//   setNumbers((p)=>[...p,100])

// } 

// const update =()=>{
//   const copy = [...numbers]
//   // const updatedata=copy.map((e,i)=>i==2?"56":e)
//   // setNumbers(updatedata)

//   setNumbers((p)=>copy.map((e,i)=>i==2?"45":e))

// }
// // Delete all even number
// const deletedata = ()=>{
//   const copy  = [...numbers]
//   const deletenumber = copy.map((e)=>e%2===0)
//   // setNumbers(deletenumber)

//   setNumbers((p)=>copy.map((e)=>e%2===0))

// }
//   // Increase all numbers by 10
// const Increase = ()=>{
  
//   const Increasenumber = numbers.map((e)=>e+10);
//   setNumbers(Increasenumber)


  

// }

// // total sum ;
// const sum =numbers.reduce((a,c)=>a+c,0)


// const Rest = ()=>{
//   setNumbers([10,20,30,40,50])
// }


//   return (
//    <>
//    <div>
//     {numbers.map((e,i)=>(
//       <div key={i}>
//        <p>{e}</p>
//       </div>
//     ))}
//    </div>

//    <h>total sum:{sum} </h><br></br>


//    <button onClick={add}>Add</button>
//    <button onClick={update}>update</button>
//    <button onClick={deletedata}>delete</button>
//    <button onClick={Increase}>Increase</button>
//    <button onClick={Rest}>Rest</button>
   
   
//    </>
//   )
// }

// export default App



// Task - 03


// import { useState } from "react";

// const App = () => {
//   const [products, setProducts] = useState([
//   "Milk", "Rice", "Bread"
// ]);


//   return (
//     <>


    
//     </>
//   )
// }

// export default App



//  Object


// Task - 04

// import { useState } from "react";

// const App = () => {

//   const [user, setUser] = useState({
//   name: "Bala",
//   age: 22,
//   city: "Chennai"
// });


// const add = ()=>{

//   const copy = {...user,Email:"pugazh@gmail.com"}

//   // setUser(copy)

//   // method 2 

//   setUser((p)=>({...p,Email:"pugazh@gmail.com"}))
  
// }

// const updatename=()=>{
//   const copy = {...user,name:"Mugund"}
//   setUser(copy)

//   // method 2 

//   // setUser((P)=>({...P,name:"Mugund"}))
// }

// const updateage = ()=>{
//   const copy = {...user,age:23}
//   // setUser(copy)

//   // method 2

//   setUser((p)=>({...p,age:23}))
// }

// const deletecity = ()=>{
// const {city ,...rest} = user ;

// // setUser(rest)

// // method 2 

// setUser((p)=>{const {city,...hello} = p 
// return hello })

// }

// const  updateobject =()=>{

//   const copy = {...user,name:"Mugund",age:23,city:"Chennai"}
//   setUser(copy)

//   // setUser((P)=>({...P,name:"Mugund",age:23,city:"Chennai"}))
// }



//   return (
//     <>






//     <div>

//       <h1>User Data</h1>

//       <p>Name:{user.name}</p>
//       <p>Age:{user.age}</p>
//       {user.city && <p>City:{user.city}</p>}
//       {user.Email && <p>Email:{user.Email}</p>}

     



//       <button onClick={add}>Add</button>

//       <button onClick={updatename}>update Name</button>
//       <button onClick={updateage}>update Age</button>
//       <button onClick={deletecity}>Delete City</button>
//       <button onClick={updateobject}> updated object</button>



//     </div>
    
//     </>
//   )
// }

// export default App


// Task - 05

import { useState } from "react";

const App = () => {

  const [product, setProduct] = useState({
  name: "Laptop",
  price: 45000,
  stock: 10
});

  return (

    <>

    



    
    </>
   
  )
}

export default App