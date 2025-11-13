import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'
export default function Query() {
  const [plate, setPlate] = useState('')
  const [result, setResult] = useState(null)
  const search = async (e) => {
    e?.preventDefault()
    if(!plate) return
    const { data:errorData, error } = await supabase
      .from('cars')
      .select('id,plate_number,status,car_type,year,owner_id')
      .eq('plate_number', plate)
      .limit(1)
    if(error){ setResult({error: error.message}); return }
    if(errorData && errorData.length>0) setResult({found: errorData[0]})
    else setResult({found: null})
  }
  return (
    <div className='min-h-screen p-6 bg-white text-black' dir='rtl'>
      <div className='max-w-2xl mx-auto'>
        <h2 className='text-2xl font-semibold mb-4'>الاستعلام عن حالة السيارة</h2>
        <form onSubmit={search} className='flex gap-3'>
          <input value={plate} onChange={e=>setPlate(e.target.value)} placeholder='رقم اللوحة' className='flex-1 border rounded-xl p-3 text-center' />
          <button className='px-4 py-2 bg-black text-white rounded-xl'>بحث</button>
        </form>
        <div className='mt-6 p-4 border rounded-xl bg-gray-50'>
          {!result && <p className='text-gray-600'>أدخل رقم اللوحة ثم اضغط بحث.</p>}
          {result && result.error && <p className='text-red-600'>خطأ: {result.error}</p>}
          {result && result.found===null && <p className='text-gray-700'>السيارة غير موجودة.</p>}
          {result && result.found && (
            <div>
              <p>اللوحة: {result.found.plate_number}</p>
              <p>النوع: {result.found.car_type}</p>
              <p>السنة: {result.found.year}</p>
              <p>الحالة: {result.found.status}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
