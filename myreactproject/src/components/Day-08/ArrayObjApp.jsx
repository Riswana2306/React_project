// import {useState} from "react";
// const App = () => {
// const [fruits, setFruits] = useState(["Apple", "Mango", "Banana"]);
// const [total,setTotal]=useState("")
// const Adding = ()=>{
//   const copy = [...fruits,"apple r"]
//   setFruits(copy)
//   setFruits((p)=>[...p,"pineapple"])
// }
// const Update=()=>{
//   const arr=[...fruits]
//   const arr1=arr.map((e,i)=>i==1?"Riswana":e)
//   setFruits((p)=>arr.map((e,i)=>i==2?"Safrosh":e))
// }
// const Delete=()=>{
//   const arr2=[...fruits]
//   const arr3=arr2.filter((e,i)=>i!==1)
//   setFruits(arr3)
// }
// const Totala=()=>{
//   const copy=[...fruits]
//   const apple=copy.length
//   setTotal(apple)
// }
// ...

// object
// Task - 04

import { useState } from 'react'

const ArrayObjApp = () => {
  const [user, setUser] = useState({
    name: 'Bala',
    age: 22,
    city: 'Chennai',
  })

  // email
  const add = () => {
    setUser((p) => ({ ...p, Email: 'riswana@gmail.com' }))
  }

  return (
    <div className="rounded-2xl border border-sky-200 bg-white/95 p-6 shadow-sm shadow-sky-100">
      <div className="space-y-2 rounded-xl border border-sky-100 bg-sky-50/70 p-4 text-sky-950">
        <p>
          <span className="font-semibold">Name:</span> {user.name}
        </p>
        <p>
          <span className="font-semibold">Age:</span> {user.age}
        </p>
        <p>
          <span className="font-semibold">City:</span> {user.city}
        </p>
        {user.Email && (
          <p>
            <span className="font-semibold">Email:</span> {user.Email}
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={add}
        className="mt-4 cursor-pointer rounded-xl bg-sky-500 px-4 py-2 font-medium text-white transition hover:bg-sky-600"
      >
        Add Email
      </button>
    </div>
  )
}

export default ArrayObjApp
