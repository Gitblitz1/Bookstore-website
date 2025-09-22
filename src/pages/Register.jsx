import { useState } from 'react'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase'
import { useNavigate } from 'react-router-dom'

export default function Register(){
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const navigate = useNavigate()

  const handleRegister = async (e) => {
    e.preventDefault()
    try{
      await createUserWithEmailAndPassword(auth,email,password)
      alert('Registration successful')
      navigate('/catalogue')
    }catch(err){
      alert(err.message)
    }
  }

  return (
    <div className="flex items-center justify-center p-8">
      <form onSubmit={handleRegister} className="card w-full max-w-md">
        <h2 className="text-2xl font-bold text-pink-700 mb-4">Register</h2>
        <input className="w-full p-2 mb-3 border rounded" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="w-full p-2 mb-3 border rounded" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="w-full py-2 rounded bg-pink-600 text-white">Register</button>
      </form>
    </div>
  )
}
