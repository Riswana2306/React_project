// import { useEffect, useState } from "react"

import { useEffect, useState } from "react"

// const Day16=()=>{
//     const[data,SetData]=useState([])

//     const[show,setShow]=useState("")


//     const click =(e)=>{
// setShow(e.target.value)
//         }

//         const on=(e)=>{
//        e.preventDafult()
//         const apple=[...data]
//         const riswana=apple.filter((e,i)=>e==apple)
        
//         setShow(riswana)

//         }




//     const apple =async()=>{
//         try{ 
//             const value =await fetch("https://dummyjson.com/products")
//             const dummy= await value.json()
//             console.log(dummy)
        
            
//             SetData(dummy.products)

//         }
//          catch(error){ 

//         }

        
//     }
//     useEffect(()=>{
//             apple()
//         },[])

//   return(<>
// <form>
// <input type="text"onChange={click}placeholder="Enter the your Products"/>
// <button onClick={on}>Search</button>
// </form>


//     {data.map((e)=>(
//         <div key={e.id}>
//         <h5>{e.title}</h5>
//         <h4>{e.category}</h4>
        

//  </div>
//     ))}            

    
//     </>)


// }
// export default Day16


const Day16 =()=>{
    const[data,showData]=useState([])
    const[search,setSearch]=useState("")


let side =[...data]
if(search){
    side=side.filter((e)=>e.title.toLowerCase().includes(search.toLowerCase()))


}




const one =async()=>{
    

    try{

        const two=await fetch("https://dummyjson.com/products")
        const third = await two.json()
        showData(third.products)

    }
    catch(error){
        console.log("Check The Error");
        
    }
}    
useEffect(()=>{
    one()
},[])
    
    return(<>
    <input type="text" onChange={(e)=>setSearch(e.target.value)} placeholder="Enter The Products" />
{side.length==0?<p>Empty</p>:side.map((e)=>(
    <div key={e.id}>
        <img src={e.thumbnail} width="200"/>
    <h4>{e.title}</h4>
    <h5>{e.price}</h5>
    <h1>{e.category}</h1>
    </div>




))}

    
    
    
    </>)


}
export default Day16





























