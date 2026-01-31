import React from 'react'
import { BookOpen, X } from 'lucide-react'

export default function Auth(props){
  const { authView, setAuthView, authError, loginEmail, setLoginEmail, loginPassword, setLoginPassword, handleLogin, registerEmail, setRegisterEmail, registerPassword, setRegisterPassword, registerName, setRegisterName, handleRegister } = props

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <BookOpen className="w-12 h-12 text-orange-600" />
            <h1 className="text-4xl font-bold text-gray-900 ml-3">BookLens</h1>
          </div>
          <p className="text-gray-600">AI-powered book discovery</p>
        </div>

        <div className="flex gap-2 mb-6">
          <button onClick={() => { setAuthView('login') }} className={`flex-1 py-2 rounded-lg font-medium ${authView==='login'?'bg-orange-600 text-white':'bg-gray-100'}`}>Login</button>
          <button onClick={() => { setAuthView('register') }} className={`flex-1 py-2 rounded-lg font-medium ${authView==='register'?'bg-orange-600 text-white':'bg-gray-100'}`}>Register</button>
        </div>

        {authError && (<div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">{authError}</div>)}

        {authView === 'login' ? (
          <form onSubmit={handleLogin}>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input type="email" value={loginEmail} onChange={(e)=>setLoginEmail(e.target.value)} required className="w-full px-4 py-2 border rounded-lg mb-4" />
            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <input type="password" value={loginPassword} onChange={(e)=>setLoginPassword(e.target.value)} required className="w-full px-4 py-2 border rounded-lg mb-6" />
            <button type="submit" className="w-full py-3 bg-orange-600 text-white rounded-lg">Login</button>
          </form>
        ) : (
          <form onSubmit={handleRegister}>
            <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
            <input type="text" value={registerName} onChange={(e)=>setRegisterName(e.target.value)} required className="w-full px-4 py-2 border rounded-lg mb-4" />
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input type="email" value={registerEmail} onChange={(e)=>setRegisterEmail(e.target.value)} required className="w-full px-4 py-2 border rounded-lg mb-4" />
            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <input type="password" value={registerPassword} onChange={(e)=>setRegisterPassword(e.target.value)} required minLength={6} className="w-full px-4 py-2 border rounded-lg mb-6" />
            <button type="submit" className="w-full py-3 bg-orange-600 text-white rounded-lg">Create Account</button>
          </form>
        )}

        <p className="mt-6 text-center text-sm text-gray-600">{authView==='login'?"Demo: Register first with any email/password":"After registration, you'll set up your preferences"}</p>
      </div>
    </div>
  )
}
