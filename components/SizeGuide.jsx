'use client';
import {useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import {useI18n} from './Locale';
import {isBottom, SIZE_CHART} from '../lib/catalog';

export default function SizeGuide({product}) {
  const {t} = useI18n();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState(isBottom(product) ? 'bottoms' : 'tops');
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = e => { if (e.key === 'Escape') setOpen(false); };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [open]);

  const rows = SIZE_CHART[tab];
  const modal = open && typeof document !== 'undefined' ? createPortal(<>
    <button className="cartmask" aria-label={t('close')} onClick={() => setOpen(false)}/>
    <div className="sizemodal" role="dialog" aria-modal="true" aria-labelledby="size-guide-title">
      <div className="sizemodalhead">
        <h2 id="size-guide-title">{t('sizeGuideTitle')}</h2>
        <button ref={closeRef} type="button" onClick={() => setOpen(false)}>{t('close')} ✕</button>
      </div>
      <div className="sizetabs" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'tops'} onClick={() => setTab('tops')}>{t('tops')}</button>
        <button type="button" role="tab" aria-selected={tab === 'bottoms'} onClick={() => setTab('bottoms')}>{t('bottoms')}</button>
      </div>
      <table dir="ltr">
        <thead>
          <tr>
            <th>{t('size')}</th>
            {tab === 'tops' ? <><th>{t('chest')}</th><th>{t('length')}</th></> : <><th>{t('waist')}</th><th>{t('hip')}</th><th>{t('length')}</th></>}
          </tr>
        </thead>
        <tbody>
          {rows.map(row => <tr key={row.size}>
            <td>{row.size}</td>
            {tab === 'tops' ? <><td>{row.chest}</td><td>{row.length}</td></> : <><td>{row.waist}</td><td>{row.hip}</td><td>{row.length}</td></>}
          </tr>)}
        </tbody>
      </table>
      <p className="sizenote">{t('sizeNote')}</p>
    </div>
  </>, document.body) : null;
  return <>
    <button type="button" className="btn3d border px-4 py-2" onClick={() => setOpen(true)}>{t('sizeGuide')}</button>
    {modal}
  </>;
}
