import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'
export default function Report(){
  const [plate,setPlate]=useState('')
  const [type,setType]=useState('')
  const [year,setYear]=useState('')
  const [reason,setReason]=useState('')
  const [msg,setMsg]=useState('')
  const submit = async (e)=>{
    e?.preventDefault()
    // create or find car, then create report
    const { data:existing } = await supabase.from('cars').select('id').eq('plate_number', plate).limit(1)
    let carId = existing && existing.length>0 ? existing[0].id : null
    if(!carId){
      const { data:car, error:carErr } = await supabase.from('cars').insert([{ plate_number:plate, car_type:type, year: parseInt(year||0), status:'reserved' }]).select().single()
      if(carErr){ setMsg('خطأ بإنشاء السيارة: '+carErr.message); return }
      carId = car.id
    }
    const { data:report, error:repErr } = await supabase.from('reports').insert([{ car_id: carId, reason }]).select().single()
    if(repErr){ setMsg('خطأ بإنشاء البلاغ: '+repErr.message); return }
    setMsg('تم إرسال البلاغ بنجاح')
    setPlate(''); setType(''); setYear(''); setReason('')
  }
  return (
    <div className='min-h-screen p-6 bg-white text-black' dir='rtl'>
      <div className='max-w-2xl mx-auto'>
        <h2 className='text-2xl font-semibold mb-4'>إضافة بلاغ جديد</h2>
        <form onSubmit={submit} className='space-y-4 bg-gray-50 p-6 rounded-xl'>
          <input value={plate} onChange={e=>setPlate(e.target.value)} placeholder='رقم اللوحة' className='w-full border rounded-xl p-3 text-center' />
          <input value={type} onChange={e=>setType(e.target.value)} placeholder='نوع السيارة' className='w-full border rounded-xl p-3 text-center' />
          <input value={year} onChange={e=>setYear(e.target.value)} placeholder='سنة الصنع' type='number' className='w-full border rounded-xl p-3 text-center' />
          <textarea value={reason} onChange={e=>setReason(e.target.value)} placeholder='سبب البلاغ' className='w-full border rounded-xl p-3' />
          <button className='w-full px-4 py-2 bg-black text-white rounded-xl'>إرسال البلاغ</button>
        </form>
        {msg && <p className='mt-4 text-green-600'>{msg}</p>}
      </div>
    </div>
  )
}
