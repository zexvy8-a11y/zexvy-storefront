import './globals.css';
import Smooth from '../components/Smooth';
import Cart from '../components/Cart';
export const metadata={title:'Zexvy',description:'Zexvy: Drip streetwear and Klassy old-money pieces.',openGraph:{title:'Zexvy'}};
export default function Layout({children}){return <html lang="en"><body><Smooth/>{children}<Cart/></body></html>}
