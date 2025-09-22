import { useState } from 'react'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase'
import { useNavigate } from 'react-router-dom'

export default function Login(){
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const navigate = useNavigate()

  const handleLogin = async (e) =>{
    e.preventDefault()
    try{
      await signInWithEmailAndPassword(auth,email,password)
      alert('Login successful')
      navigate('/catalogue')
    }catch(err){
      alert(err.message)
    }
  }

  return (
    <div className="flex items-center justify-center p-8">
      <form onSubmit={handleLogin} className="card w-full max-w-md">
        <h2 className="text-2xl font-bold text-indigo-700 mb-4">Login</h2>
        <input className="w-full p-2 mb-3 border rounded" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="w-full p-2 mb-3 border rounded" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="w-full py-2 rounded bg-indigo-600 text-white">Login</button>
      </form>
    </div>
  )
}
