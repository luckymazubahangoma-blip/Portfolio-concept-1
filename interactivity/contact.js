document.addEventListener("DOMContentLoaded", () => {
  const track=document.querySelector("[data-contact-track]");
  const stage=track?.querySelector(".contact-scroll-stage");
  const cards=track?[...track.querySelectorAll("[data-contact-step]")]:[];
  if(track&&stage&&cards.length){
    const mobile=matchMedia("(max-width:700px)");
    const activate=i=>cards.forEach((card,n)=>{const on=n===i;card.classList.toggle("is-active",on);card.setAttribute("aria-expanded",String(on));});
    if(mobile.matches){
      track.style.height="auto";
      stage.style.position="relative";
      cards.forEach(card=>{card.style.position="relative";});
      if("IntersectionObserver"in window){
        const observer=new IntersectionObserver(entries=>{
          const visible=entries.filter(entry=>entry.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio);
          if(visible.length)activate(cards.indexOf(visible[0].target));
        },{threshold:[.25,.45,.65],rootMargin:"-12% 0px -12% 0px"});
        cards.forEach(card=>observer.observe(card));
      }else{
        const onScroll=()=>{let best=0,distance=Infinity;cards.forEach((card,i)=>{const rect=card.getBoundingClientRect();const d=Math.abs(rect.top+rect.height/2-innerHeight/2);if(d<distance){distance=d;best=i;}});activate(best);};
        addEventListener("scroll",onScroll,{passive:true});onScroll();
      }
    }else{
      let step=0,max=0,queued=false;
      const update=()=>{const travelled=Math.min(max,Math.max(0,-track.getBoundingClientRect().top));activate(step?Math.min(cards.length-1,Math.round(travelled/step)):0);queued=false;};
      const measure=()=>{step=Math.round(innerHeight*.78);max=step*(cards.length-1);track.style.height=`${Math.max(stage.offsetHeight,innerHeight)+max}px`;update();};
      const request=()=>{if(queued)return;queued=true;requestAnimationFrame(update);};
      addEventListener("scroll",request,{passive:true});addEventListener("resize",measure,{passive:true});
      if("ResizeObserver"in window)new ResizeObserver(measure).observe(stage);
      measure();if(document.fonts?.ready)document.fonts.ready.then(measure);
    }
  }
  const form=document.getElementById("agency-contact-form"),status=document.getElementById("form-status");
  if(!form||!status)return;
  form.addEventListener("submit",event=>{
    event.preventDefault();if(!form.reportValidity())return;
    const d=new FormData(form);
    const subject=encodeURIComponent(`New project enquiry — ${d.get("name")}`);
    const body=encodeURIComponent([`Name: ${d.get("name")}`,`Email: ${d.get("email")}`,`Company: ${d.get("company")||"Not provided"}`,`Service: ${d.get("service")}`,`Budget: ${d.get("budget")||"Not provided"}`,`Timeline: ${d.get("timeline")||"Not provided"}`,"","Project details:",d.get("message")].join("\n"));
    status.textContent="Your enquiry is ready. Your email app will open with the details filled in; add the studio's recipient address before sending.";
    window.location.href=`mailto:?subject=${subject}&body=${body}`;
  });
});