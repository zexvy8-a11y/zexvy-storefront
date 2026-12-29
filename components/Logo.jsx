import Link from 'next/link';

export default function Logo({href='/', size='md', className=''}){
  const mark=<span className={`wordmark wordmark-${size} ${className}`.trim()} dir="ltr" aria-label="Zexvy">
    <span className="wordmark-drip">ZEX</span><span className="wordmark-klassy">VY</span>
  </span>;
  return href?<Link href={href} className="wordmark-link" aria-label="Zexvy home">{mark}</Link>:mark;
}
