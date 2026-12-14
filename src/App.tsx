/*
//afficher le texte en direct (useState)
import { useState, type ChangeEvent } from "react"

export function App() {
  const [value, setValue] = useState("")

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value)
  }

  return (
    <div className="flex min-h-svh p-6 gap-4 items-center justify-center">
      <input type="text" className="border rounded px-3 py-1" onChange={handleChange} />
      <h1>{value}</h1>
    </div>
  )
}

export default App
*/
//lire la valeur au clic (useRef)
import { useRef } from "react"

export function App() {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleClick = () => {
    console.log(inputRef.current?.value)
  }

  return (
    <div className="flex min-h-svh p-6 gap-4 items-center justify-center">
      <button className="border rounded px-3 py-1" onClick={handleClick}>Click</button>
      <input type="text" className="border rounded px-3 py-1" placeholder="Tapez ici" ref={inputRef} />
    </div>
  )
}

export default App
