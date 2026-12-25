import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
const users = [
  { id: 1, name: "Aarav"},
  { id: 2, name: "Priya"},
  { id: 3, name: "Pinku"},
  { id: 4, name: "Shikha"},
  { id: 5, name: "Poonam"},
  { id: 6, name: "Vaibhav"}
];

function App() {
  const [user, setUser] = useState("")

  return (
    <>
    <input type='text' onChange={(e)=>setUser(e.target.value)}/>
    {
      users.filter(()=>name==user)
    }
  </>
  );
}

export default App
