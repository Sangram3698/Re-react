import { useCallback, useState,useEffect, useRef } from "react"


function App() {

  const [length,setLength]=useState(8);
  const[num,setNum]=useState(false);
  const [character,setCharacter]=useState(false);
  const [password,setPassword]=useState("");
  const passRef=useRef(null);

  const copyToClipboard=useCallback(()=>{
    passRef.current?.select();
    window.navigator.clipboard.writeText(password);
  },[password])

  const passGen=useCallback(()=>{
    let p="";
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if(num) str+="1234567890"
    if(character) str+="!@#$%^&*()_+-="
    for(let i=0;i<length;i++){
      let char=Math.floor(Math.random()*str.length+1);
      p+=str.charAt(char);
    }
    setPassword(p);
  },[length,num,character,setPassword]);
  useEffect(()=>{
    passGen()
  },[length,num,character,passGen])

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-amber-950">
  {/* Card */}
  <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-6 space-y-6">
    <h1 className="text-center text-amber-950 text-2xl">Password Generator</h1>
    {/* Password field + copy */}
    <div className="flex gap-2">
      <input
        type="text"
        value={password}
        readOnly
        ref={passRef}
        className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button onClick={copyToClipboard} className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 active:scale-95 transition">
        Copy
      </button>
    </div>

    {/* Controls */}
    <div className="space-y-4">

      {/* Length slider */}
      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">
          Password Length:{length}
        </label>
        <input
          type="range"
          min={6}
          max={50}
          onChange={(e)=>setLength(e.target.value)}
          className="w-full accent-blue-500"
        />
      </div>

      {/* Checkboxes */}
      <div className="flex gap-6">
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" defaultValue={num} onChange={()=>{setNum((prev)=>!prev)}} className="accent-blue-500" />
          Numbers
        </label>

        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" defaultValue={character} onChange={()=>setCharacter((prev)=>!prev)} className="accent-blue-500" />
          Symbols
        </label>
      </div>

    </div>
  </div>
</div>

    </>
  )
}

export default App
