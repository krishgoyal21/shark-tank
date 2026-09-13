"use client";
import {useEffect,useRef} from "react";
export function MotionSystem(){
 const cursorRef=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const cursor=cursorRef.current;
  const reveals=[...document.querySelectorAll<HTMLElement>(".content-section .section-index,.content-section h2,.round-card,.score-card,.slot,.board-row,.fair-grid>div,.status-card,.final-cta>*")];
  reveals.forEach((el,i)=>{el.classList.add("motion-reveal");el.style.setProperty("--delay",String((i%6)*55)+"ms")});
  const observer=new IntersectionObserver(entries=>entries.forEach(e=>e.isIntersecting&&e.target.classList.add("is-visible")),{threshold:.12,rootMargin:"0px 0px -8%"});
  reveals.forEach(el=>observer.observe(el));
  const onMove=(e:MouseEvent)=>{document.documentElement.style.setProperty("--mx",e.clientX+"px");document.documentElement.style.setProperty("--my",e.clientY+"px");cursor?.classList.add("is-active");cursor?.animate({transform:"translate3d("+e.clientX+"px,"+e.clientY+"px,0)"},{duration:420,fill:"forwards",easing:"cubic-bezier(.2,.75,.25,1)"})};
  const onLeave=()=>cursor?.classList.remove("is-active");
  const onHover=(e:Event)=>{const target=e.target as HTMLElement;const interactive=!!target.closest("a,button,summary,.round-card,.slot,.board-row");const violet=!!target.closest("#journey,.status-section,.round-card:nth-child(3)");const pink=!!target.closest(".kinetic-ticker,#scoring,.round-card:nth-child(2)");const acid=!!target.closest("#about,.final-cta,.round-card:nth-child(1),.score-card.final");cursor?.classList.toggle("is-hovering",interactive);cursor?.classList.toggle("on-violet",violet);cursor?.classList.toggle("on-pink",pink);cursor?.classList.toggle("on-acid",acid)};
  const onScroll=()=>document.documentElement.style.setProperty("--scroll",(scrollY/(document.documentElement.scrollHeight-innerHeight)*100)+"%");
  const cards=[...document.querySelectorAll<HTMLElement>(".round-card")];
  const tilts=cards.map(card=>{const move=(e:MouseEvent)=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.setProperty("--rx",(-y*5)+"deg");card.style.setProperty("--ry",(x*6)+"deg");card.style.setProperty("--cx",((x+.5)*100)+"%");card.style.setProperty("--cy",((y+.5)*100)+"%")};const leave=()=>{card.style.setProperty("--rx","0deg");card.style.setProperty("--ry","0deg")};card.addEventListener("mousemove",move);card.addEventListener("mouseleave",leave);return{card,move,leave}});
  addEventListener("mousemove",onMove);document.addEventListener("mouseover",onHover);document.addEventListener("mouseleave",onLeave);addEventListener("scroll",onScroll,{passive:true});onScroll();
  return()=>{observer.disconnect();removeEventListener("mousemove",onMove);document.removeEventListener("mouseover",onHover);document.removeEventListener("mouseleave",onLeave);removeEventListener("scroll",onScroll);tilts.forEach(x=>{x.card.removeEventListener("mousemove",x.move);x.card.removeEventListener("mouseleave",x.leave)})}
 },[]);
 return <><div className="scroll-progress"/><div ref={cursorRef} className="motion-cursor" aria-hidden="true"/><div className="page-grain"/></>
}
