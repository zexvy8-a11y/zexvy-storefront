import './globals.css';
import Smooth from '../components/Smooth';
import Cart from '../components/Cart';
import Header from '../components/Header';

export const metadata={
  metadataBase:new URL('https://zexvy.netlify.app'),
  title:{default:'Zexvy',template:'%s · Zexvy'},
  description:'Zexvy is a Riyadh clothing resale shop: Drip streetwear and Klassy old-money pieces, priced in SAR.',
  openGraph:{title:'Zexvy',description:'Drip streetwear and Klassy old-money pieces from Riyadh.',type:'website'},
  twitter:{card:'summary',title:'Zexvy'}
};

export default function Layout({children}){
  return <html lang="en">
    <body>
      <a className="skip" href="#content">Skip to content</a>
      <Smooth/>
      <Header/>
      {children}
      <Cart/>
    </body>
  </html>;
}
