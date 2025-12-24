import { useState } from 'react'
import Button from './components/Button'

function App() {
     const [color,setColor]=useState("white");
  return (
    <>
    <div className='w-full h-screen duration-200' style={{backgroundColor:color}}>
      <h1>Hello there!!</h1>
      <div className="fixed bottom-4 left-0 w-full flex flex-wrap justify-center gap-3 px-4">
        <Button className="bg-blue-500 text-white px-4 py-2 rounded " onClick={()=>setColor("blue")} name="Blue"/>
        <br />
        <Button className="bg-red-500 text-white px-4 py-2 rounded" onClick={()=>setColor("red")} name="red"/>
      <br />
        <Button className="bg-orange-500 text-white px-4 py-2 rounded" onClick={()=>setColor("orange")} name="orange"/>
        <br />
        <Button className="bg-green-500 text-white px-4 py-2 rounded" onClick={()=>setColor("green")} name="green"/>
        <br />
        <Button className="bg-gray-500 text-white px-4 py-2 rounded" onClick={()=>setColor("gray")} name="gray"/>
        <br />
        <Button className="bg-yellow-500 text-white px-4 py-2 rounded" onClick={()=>setColor("yellow")} name="yellow"/>
        <br />
        <Button className="bg-purple-500 text-white px-4 py-2 rounded" onClick={()=>setColor("purple")} name="purple"/>
        <br />
        <Button className="bg-pink-500 text-white px-4 py-2 rounded" onClick={()=>setColor("pink")} name="pink"/>
       </div>
      </div>
    </>
  )
}

export default App
