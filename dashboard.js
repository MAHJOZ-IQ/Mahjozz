import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
export default function Dashboard(){
  const [reports,setReports]=useState([])
  useEffect(()=>{ const load=async()=>{ const { data } = await supabase.from('reports').select('id,reason,created_at,car_id'); setReports(data||[]) }; load() },[])
  return (
    <div className='min-h-screen p-6 bg-white text-black' dir='rtl'>
      <div className='max-w-3xl mx-auto'>
        <h2 className='text-2xl font-semibold mb-4'>لوحة التحكم</h2>
        <div className='space-y-3'>
          {reports.length===0 && <p className='text-gray-600'>لا توجد بلاغات بعد.</p>}
          {reports.map(r=>(
            <div key={r.id} className='p-4 border rounded-xl bg-gray-50'>
              <p>بلاغ: {r.reason}</p>
              <p className='text-sm text-gray-500'>تاريخ: {new Date(r.created_at).toLocaleString()}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
