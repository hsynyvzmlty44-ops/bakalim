"use client";
import { useEffect, useRef, useState } from "react";
import { HolidayTree } from "@/components/holiday-decor";
import { giftCountdown, HOLIDAY_LETTER } from "@/lib/holiday";

export function HolidayGift() {
  const [now,setNow] = useState<number | null>(null);
  const [opened,setOpened] = useState(false);
  const [letterOpen,setLetterOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(()=>{ const tick=()=>setNow(Date.now()); tick(); const timer=window.setInterval(tick,1000); document.addEventListener("visibilitychange",tick); return ()=>{clearInterval(timer);document.removeEventListener("visibilitychange",tick);}; },[]);
  const countdown = now === null ? null : giftCountdown(now);
  function openGift(){ if(!giftCountdown(Date.now()).ready) return; setOpened(true);setLetterOpen(false);dialog.current?.showModal(); }
  function closeGift(){ dialog.current?.close(); trigger.current?.focus(); }
  useEffect(()=>{
    const modal=dialog.current;
    const restore=()=>{document.body.style.overflow="";};
    if(modal?.open) document.body.style.overflow="hidden";
    modal?.addEventListener("close",restore);
    return ()=>{restore();modal?.removeEventListener("close",restore);};
  },[opened]);
  return <section className="holiday-gift" aria-labelledby="holiday-heading">
    <div className="holiday-tree-scene"><HolidayTree id="gift-fir"/></div>
    <div className="holiday-gift-copy">
      <p className="holiday-kicker">ARALIK, 2026</p>
      <h2 id="holiday-heading">Sana, sevgilim.</h2>
      <p className="holiday-date">25 Aralık <span>·</span> 18.00</p>
      <div className="holiday-countdown" role="timer" aria-label="Hediyenin açılmasına kalan süre">
        {["Gün","Saat","Dakika","Saniye"].map((unit,i)=><div key={unit}><strong>{countdown ? String(countdown.values[i]).padStart(2,"0") : "—"}</strong><span>{unit}</span></div>)}
      </div>
      <p className="holiday-caption">{countdown?.ready ? "Artık açabilirsin." : "25 Aralık, saat 18.00’de açılacak."}</p>
    </div>
    <button ref={trigger} className={`holiday-present ${opened?"has-opened":""}`} onClick={openGift} aria-disabled={!countdown?.ready} aria-label={countdown?.ready?"Hediye kutusunu aç":"Hediye kutusu 25 Aralık saat 18.00’de açılacak"}>
      <span className="present-halo"/><span className="present-box"><span className="present-ribbon"/><span className="present-lid"><span className="bow-left"/><span className="bow-right"/><span className="bow-knot"/></span><span className="present-tag">25<span>ARALIK</span></span></span>
      <span className="present-hint">{countdown?.ready?"AÇMAK İÇİN DOKUN":"SENİN İÇİN"}</span>
    </button>
    <dialog ref={dialog} aria-labelledby="envelope-title" className={`holiday-dialog ${letterOpen ? "letter-revealed" : ""}`} onClose={()=>{setOpened(false);trigger.current?.focus();}} onClick={e=>{if(e.target===e.currentTarget)closeGift();}}>
      <div className="holiday-dialog-inner">
        <button className="holiday-close" type="button" onClick={closeGift} aria-label="Zarfı kapat">×</button>
        <p className="holiday-kicker">10. AYIMIZ</p>
        <h2 id="envelope-title" className="envelope-title">İyi ki hayatımdasın.</h2>
        <button className={`holiday-envelope ${letterOpen?"is-open":""}`} type="button" onClick={()=>setLetterOpen(true)} aria-expanded={letterOpen} aria-label="Mühürlü zarfı aç">
          <span className="envelope-back"/><span className="envelope-paper" aria-hidden="true"><span>Sevgilime…</span></span><span className="envelope-front"/><span className="envelope-flap"/><span className="envelope-seal">♥</span>
        </button>
        <p className="envelope-instruction">{letterOpen?"♥":"Açmak için kalbe dokun."}</p>
        {letterOpen && <article className="holiday-letter" aria-label="Onuncu ay mektubun"><p>{HOLIDAY_LETTER}</p><span className="letter-heart" aria-hidden="true">♡</span><button className="letter-done" type="button" onClick={closeGift}>Zarfı kapat</button></article>}
      </div>
    </dialog>
  </section>;
}
