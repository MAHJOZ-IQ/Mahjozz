import Link from 'next/link'
export default function Header(){ return (
  <header className='w-full border-b py-4 px-6 bg-white text-black'>
    <div className='max-w-4xl mx-auto flex justify-between items-center'>
      <h1 className='text-2xl font-bold'>محجوز</h1>
      <nav className='flex gap-4 text-sm'>
        <Link href='/'>الرئيسية</Link>
        <Link href='/query'>استعلام</Link>
        <Link href='/report'>إضافة بلاغ</Link>
      </nav>
    </div>
  </header>
) }
