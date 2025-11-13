import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'
export default function Login(){
  const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [msg,setMsg]=useState('')
  const submit=async(e)=>{ e?.preventDefault(); const { error } = await supabase.auth.signInWithPassword({ email, password }); if(error) setMsg(error.message); else setMsg('تم تسجيل الدخول') }
  return (
    <div className='min-h-screen p-6 bg-white text-black' dir='rtl'>
      <div className='max-w-md mx-auto'>
        <h2 className='text-2xl font-semibold mb-4'>تسجيل الدخول</h2>
        <form onSubmit={submit} className='space-y-4 bg-gray-50 p-6 rounded-xl'>
          <input value={email} onChange={e=>setEmail(e.target.value)} placeholder='البريد الإلكتروني' className='w-full border rounded-xl p-3 text-right' />
          <input value={password} onChange={e=>setPassword(e.target.value)} placeholder='كلمة المرور' type='password' className='w-full border rounded-xl p-3 text-right' />
          <button className='w-full px-4 py-2 bg-black text-white rounded-xl'>دخول</button>
        </form>
        {msg && <p className='mt-4 text-red-600'>{msg}</p>}
      </div>
    </div>
  )
}
