import type { CSSProperties } from "react";

export function HolidayTree({ id = "fir" }: { id?: string }) {
  return <svg className="holiday-tree" viewBox="0 0 360 480" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id={`${id}-pine`} x1="80" y1="200" x2="290" y2="260" gradientUnits="userSpaceOnUse"><stop stopColor="#092d23"/><stop offset=".46" stopColor="#28674b"/><stop offset="1" stopColor="#071f19"/></linearGradient>
      <linearGradient id={`${id}-gold`}><stop stopColor="#90602a"/><stop offset=".4" stopColor="#fff0ac"/><stop offset=".65" stopColor="#d7ad5d"/><stop offset="1" stopColor="#795020"/></linearGradient>
      <radialGradient id={`${id}-red`} cx=".3" cy=".25"><stop stopColor="#ffb5a2"/><stop offset=".28" stopColor="#c33e3f"/><stop offset="1" stopColor="#630e20"/></radialGradient>
      <filter id={`${id}-glow`}><feGaussianBlur stdDeviation="3"/></filter>
    </defs>
    <ellipse cx="180" cy="452" rx="148" ry="16" fill="#000" opacity=".2"/>
    <path d="M168 379h24v60h-24z" fill="#64452d"/>
    <path d="M180 48L178 421" stroke="#705139" strokeWidth="5"/>
    {Array.from({length:17},(_,row)=>{
      const y=70+row*20;
      const span=12+row*8+Math.sin(row*3.7)*5;
      return <g key={row}>{[-1,1].map(side=>{
        const tipX=180+side*span, tipY=y+25+row*.7;
        const needles=Array.from({length:15},(_,n)=>{
          const t=n/15,x=180+side*span*t,by=y+(tipY-y)*t+Math.sin(n*2.3+row)*3;
          const len=15+(1-t)*20+Math.sin(n*4.1+row)*7;
          return `M${x} ${by}l${side*len*.55} ${-len} M${x} ${by}l${side*len} ${len*.3}`;
        }).join(" ");
        return <g key={side}><path d={`M180 ${y}Q${180+side*span*.5} ${y+12} ${tipX} ${tipY}`} stroke="#36513a" strokeWidth="3"/><path d={needles} stroke={row%3===0?"#688161":row%3===1?"#345b40":"#49734d"} strokeWidth="3.8" strokeLinecap="round"/><path d={needles} transform="translate(2 3)" stroke="#153e2d" strokeWidth="1.2" opacity=".7"/></g>;
      })}</g>;
    })}
    <path d="M153 116Q220 145 206 155M133 175Q240 209 230 220M104 239Q263 275 257 285M75 309Q286 348 293 355" stroke={`url(#${id}-gold)`} strokeWidth="3"/>
    {[[161,115],[205,150],[144,180],[224,211],[126,239],[252,275],[103,309],[280,348],[155,352],[201,289],[174,230],[177,176],[218,380],[118,380]].map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r="7" fill="#ffdd84" opacity=".5" filter={`url(#${id}-glow)`}/><circle className="tree-light" style={{animationDelay:`${i*.3}s`}} cx={x} cy={y} r="2.5" fill="#ffe7a1"/></g>)}
    {[[174,145],[149,216],[220,246],[137,286],[187,328],[91,361],[254,367]].map(([x,y],i)=><g key={i}><path d={`M${x} ${y-14}v6`} stroke="#e4c17c"/><circle cx={x} cy={y} r={i%2?9:11} fill={`url(#${id}-red)`}/><circle cx={x-3} cy={y-4} r="2" fill="#ffd6b2" opacity=".6"/></g>)}
    <path d="m180 15 7 19 20 1-16 13 5 20-16-11-17 11 6-20-16-13 20-1z" fill={`url(#${id}-gold)`}/>
    <path d="M75 420h66v35H75z" fill="#83192b"/><path d="M101 420h10v35h-10zM71 416h74v10H71z" fill={`url(#${id}-gold)`}/>
    <path d="M225 406h64v49h-64z" fill="#234b39"/><path d="M251 406h11v49h-11zM221 403h72v10h-72z" fill={`url(#${id}-gold)`}/>
  </svg>;
}

export function HolidayDecor() {
  return <div className="holiday-atmosphere" aria-hidden="true">
    <div className="holiday-garland">{Array.from({length:16},(_,i)=><i key={i} style={{"--i":i} as CSSProperties}><b/></i>)}</div>
    <div className="holiday-baubles"><span/><span/><span/></div>
    <div className="holiday-snow">{Array.from({length:10},(_,i)=><i key={i} style={{left:`${(i*47)%100}%`,animationDelay:`${-i*1.7}s`,animationDuration:`${16+i%7*3}s`,width:i%3?2:4,height:i%3?2:4} as CSSProperties}/>)}</div>
  </div>;
}
