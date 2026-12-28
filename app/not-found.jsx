import Link from 'next/link';
import Logo from '../components/Logo';

export default function NotFound(){
  return <main id="content" className="mx-auto max-w-xl p-8 pt-24 text-center">
    <Logo href={null} size="lg"/>
    <h1 className="mt-8 text-4xl">Page not found</h1>
    <p className="mt-3 opacity-80">That piece is not in the drop.</p>
    <p className="mt-8 flex justify-center gap-4">
      <Link href="/drip" className="btn3d border px-5 py-2">Shop Drip</Link>
      <Link href="/klassy" className="btn3d border px-5 py-2">Shop Klassy</Link>
    </p>
  </main>;
}
