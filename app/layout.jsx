import './globals.css';
import Smooth from '../components/Smooth';
import Cart from '../components/Cart';
import Header from '../components/Header';
import Footer from '../components/Footer';
import WhatsApp from '../components/WhatsApp';
import {LocaleProvider} from '../components/Locale';
import {getLocale} from '../lib/locale';
import {dirFor} from '../lib/i18n';

export const metadata = {
  metadataBase: new URL('https://zexvy.netlify.app'),
  title: {default: 'Zexvy', template: '%s · Zexvy'},
  description: 'Zexvy is a Riyadh clothing resale shop: Drip streetwear and Klassy old-money pieces, priced in SAR.',
  openGraph: {title: 'Zexvy', description: 'Drip streetwear and Klassy old-money pieces from Riyadh.', type: 'website', locale: 'en_SA'},
  twitter: {card: 'summary_large_image', title: 'Zexvy'}
};

export default async function Layout({children}) {
  const locale = await getLocale();
  return <html lang={locale} dir={dirFor(locale)}>
    <body>
      <LocaleProvider initial={locale}>
        <a className="skip" href="#content">{locale === 'ar' ? 'تخطي إلى المحتوى' : 'Skip to content'}</a>
        <Smooth/>
        <Header/>
        {children}
        <Footer/>
        <Cart/>
        <WhatsApp/>
      </LocaleProvider>
    </body>
  </html>;
}
