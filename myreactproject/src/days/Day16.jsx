import { useState } from "react"

const Day16=()=>{
    const[data,SetData]=useState([])


    const apple =async()=>{
        try{ 
            const value =await store("https://dummyjson.com/products")
            const dummy= await value.json()
            SetData(dummy.products)

        }
         catch(error){ 

        }
    }
    apple()

  return(<>
    {data.map((e)=>(
        <div key={e.id}>
        <h5>{e.name}</h5>
        <h4>{e.price}</h4>


        </div>
    ))}            

    
    </>)


}
export default Day16