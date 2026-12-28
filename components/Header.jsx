'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import Logo from './Logo';

export default function Header(){
  const home=usePathname()==='/';
  return <header className="sitehead">
    {!home&&<Logo size="sm"/>}
    <nav className="sitenav" aria-label="Collections">
      <Link href="/drip">Drip</Link>
      <Link href="/klassy">Klassy</Link>
    </nav>
  </header>;
}
