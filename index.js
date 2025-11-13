import Link from 'next/link'
export default function Home() {
  return (
    <div className='min-h-screen flex flex-col items-center justify-center bg-white text-black' dir='rtl'>
      <header className='w-full border-b py-4 px-6'>
        <div className='max-w-4xl mx-auto flex justify-between items-center'>
          <h1 className='text-2xl font-bold'>محجوز</h1>
          <nav className='flex gap-4 text-sm'>
            <Link href='/query'>استعلام</Link>
            <Link href='/report'>إضافة بلاغ</Link>
            <Link href='/login'>تسجيل</Link>
          </nav>
        </div>
      </header>
      <main className='flex-1 flex flex-col items-center justify-center text-center p-6'>
        <h2 className='text-4xl font-semibold mb-4'>تحمي حقوقك وتعرف وضع سيارتك خلال ثوانٍ</h2>
        <p className='max-w-xl text-gray-600 mb-6'>محجوز يجمع البلاغات عن السيارات التي لم تُنقل ملكيتها بعد البيع.</p>
        <Link href='/query'><button className='px-6 py-3 bg-black text-white rounded-xl'>استعلام الآن</button></Link>
      </main>
      <footer className='w-full border-t py-4 text-center text-sm text-gray-500'>
        © {new Date().getFullYear()} محجوز
      </footer>
    </div>
  )
}
