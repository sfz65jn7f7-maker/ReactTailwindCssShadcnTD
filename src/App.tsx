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
