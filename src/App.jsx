import { useState } from "react"


function App() {
const [colour, setColour]=useState("brown");

  return (
    <div className="w-full h-screen duration-200" style={{backgroundColor:colour}}>

      <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
        
   <div className="fixed flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl">

 <button onClick={()=>setColour("red")} className="px-4 py-1 rounded text-white outline-none" style={{backgroundColor:"red"}}> Red</button>

 <button onClick={()=>setColour("Green")} className="px-4 py-1 rounded text-white outline-none" style={{backgroundColor:"green"}}> Green</button>

  <button onClick={()=>setColour("Blue")} className="px-4 py-1 rounded text-white outline-none" style={{backgroundColor:"blue"}}> Blue</button>


 <button onClick={()=>setColour("pink")} className="px-4 py-1 rounded text-white outline-none" style={{backgroundColor:"pink"}}> pink</button>

  <button onClick={()=>setColour("purple")} className="px-4 py-1 rounded text-white outline-none" style={{backgroundColor:"purple"}}> purple</button>

   <button onClick={()=>setColour("yellow")} className="px-4 py-1 rounded text-white outline-none" style={{backgroundColor:"yellow"}}> yellow</button>

    <button onClick={()=>setColour("Black")} className="px-4 py-1 rounded text-white outline-none" style={{backgroundColor:"Black"}}> Black</button>

     <button onClick={()=>setColour("lavender")} className="px-4 py-1 rounded text-white outline-none" style={{backgroundColor:"lavender"}}> lavender</button>

     </div>
   </div>

    </div>
  )
}

export default App
