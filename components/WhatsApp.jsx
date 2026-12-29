'use client';
import {useI18n} from './Locale';

export default function WhatsApp() {
  const {t} = useI18n();
  const raw = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '';
  const number = raw.replace(/[^\d]/g, '');
  if (!number) return null;
  return <a
    className="whatsapp btn3d"
    href={`https://wa.me/${number}`}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={t('whatsapp')}
  >
    WhatsApp
  </a>;
}
