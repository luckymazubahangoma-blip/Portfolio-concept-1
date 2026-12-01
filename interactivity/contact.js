document.addEventListener("DOMContentLoaded", () => {
  const track=document.querySelector("[data-contact-track]");
  const stage=track?.querySelector(".contact-scroll-stage");
  const cards=track?[...track.querySelectorAll("[data-contact-step]")]:[];
  if(track&&stage&&cards.length){
    let step=0,max=0,queued=false;
    const activate=i=>cards.forEach((card,n)=>{const on=n===i;card.classList.toggle("is-active",on);card.setAttribute("aria-expanded",String(on));});
    const update=()=>{const travelled=Math.min(max,Math.max(0,-track.getBoundingClientRect().top));activate(step?Math.min(cards.length-1,Math.round(travelled/step)):0);queued=false;};
    const measure=()=>{const mobile=matchMedia("(max-width:760px)").matches;step=Math.round(innerHeight*(mobile?.86:.78));max=step*(mobile?cards.length:cards.length-1);track.style.height=`${Math.max(stage.offsetHeight,innerHeight)+max}px`;update();};
    const request=()=>{if(queued)return;queued=true;requestAnimationFrame(update);};
    if(matchMedia("(prefers-reduced-motion:reduce)").matches){track.style.height="auto";cards.forEach(c=>{c.classList.add("is-active");c.setAttribute("aria-expanded","true");});}
    else{addEventListener("scroll",request,{passive:true});addEventListener("resize",measure,{passive:true});if("ResizeObserver"in window)new ResizeObserver(measure).observe(stage);measure();if(document.fonts?.ready)document.fonts.ready.then(measure);}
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