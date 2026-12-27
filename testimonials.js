(function(){ "use strict";
const endpoint="https://lbeogliqawtqigipwjuh.supabase.co/functions/v1/website-testimonials";
const anonKey="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxiZW9nbGlxYXd0cWlnaXB3anVoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODcyNzM1NDYsImV4cCI6MjEwMjg0OTU0Nn0.oBIV9Pzi4ajRgwdUt3tWEN1bl1O21TztLd_3hJmsy9M";
const requestHeaders={apikey:anonKey,Authorization:"Bearer "+anonKey};
function node(parent,tag,cls,value){const n=document.createElement(tag);if(cls)n.className=cls;n.textContent=value||"";parent.appendChild(n);return n;}
function buildCard(item,index,total){
 const card=document.createElement("article");card.className="testimonial-card testimonial-slide";card.setAttribute("role","group");card.setAttribute("aria-roledescription","slide");card.setAttribute("aria-label",(index+1)+" of "+total);card.setAttribute("aria-hidden",index===0?"false":"true");
 if(item.photo_url){const photo=document.createElement("img");photo.className="testimonial-photo";photo.src=item.photo_url;photo.alt="Photo of "+item.full_name;photo.loading="lazy";photo.decoding="async";photo.referrerPolicy="no-referrer";card.appendChild(photo);}
 const icon=node(card,"div","quote-icon","");const i=document.createElement("i");i.className="fa-solid fa-quote-left";icon.appendChild(i);
 node(card,"blockquote","","“"+item.testimonial+"”");node(card,"div","testimonial-author","— "+item.full_name);
 const meta=[item.designation,item.organisation].filter(Boolean).join(" · ");if(meta)node(card,"div","testimonial-role",meta);
 return card;
}
function renderSlider(target,items){
 target.replaceChildren();
 const slider=node(target,"div","testimonial-slider","");slider.setAttribute("role","region");slider.setAttribute("aria-roledescription","carousel");slider.setAttribute("aria-label","Client testimonials");
 const viewport=node(slider,"div","testimonial-viewport","");const track=node(viewport,"div","testimonial-track","");
 items.forEach((item,index)=>track.appendChild(buildCard(item,index,items.length)));
 if(items.length<2)return;
 const controls=node(slider,"div","testimonial-slider-controls","");
 const previous=node(controls,"button","testimonial-arrow testimonial-previous","");previous.type="button";previous.setAttribute("aria-label","Previous testimonial");previous.innerHTML='<i class="fa-solid fa-chevron-left" aria-hidden="true"></i>';
 const dots=node(controls,"div","testimonial-dots","");dots.setAttribute("aria-label","Choose testimonial");
 const next=node(controls,"button","testimonial-arrow testimonial-next","");next.type="button";next.setAttribute("aria-label","Next testimonial");next.innerHTML='<i class="fa-solid fa-chevron-right" aria-hidden="true"></i>';
 let active=0,timer=null;
 const reducedMotion=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 function show(index){active=(index+items.length)%items.length;track.style.transform="translateX(-"+(active*100)+"%)";
  Array.from(track.children).forEach((slide,i)=>slide.setAttribute("aria-hidden",i===active?"false":"true"));
  Array.from(dots.children).forEach((dot,i)=>{dot.classList.toggle("active",i===active);if(i===active)dot.setAttribute("aria-current","true");else dot.removeAttribute("aria-current");});
 }
 function stop(){if(timer){window.clearInterval(timer);timer=null;}}
 function start(){stop();if(!reducedMotion)timer=window.setInterval(()=>show(active+1),6500);}
 items.forEach((item,index)=>{const dot=node(dots,"button","testimonial-dot","");dot.type="button";dot.setAttribute("aria-label","Show testimonial "+(index+1));dot.addEventListener("click",()=>{show(index);start();});});
 previous.addEventListener("click",()=>{show(active-1);start();});next.addEventListener("click",()=>{show(active+1);start();});
 slider.addEventListener("mouseenter",stop);slider.addEventListener("mouseleave",start);slider.addEventListener("focusin",stop);slider.addEventListener("focusout",event=>{if(!slider.contains(event.relatedTarget))start();});
 show(0);start();
}
async function load(){const target=document.getElementById("testimonial-list");if(!target)return;try{
 const res=await fetch(endpoint,{method:"POST",headers:{...requestHeaders,"Content-Type":"application/json"},body:JSON.stringify({action:"public_list"})});const data=await res.json();if(!res.ok||!data.success)throw Error();
 if(!data.testimonials.length){target.replaceChildren();node(target,"p","testimonial-empty","Our client testimonials will appear here once approved. We welcome you to share your experience.");return;}
 renderSlider(target,data.testimonials);
 }catch(e){target.replaceChildren();node(target,"p","testimonial-empty","Testimonials are temporarily unavailable. Please check back shortly.");console.error("TUPS testimonials:",e);}}
async function submit(e){e.preventDefault();const form=e.target;if(!(form instanceof HTMLFormElement))return;const button=form.querySelector('button[type="submit"]'),status=document.getElementById("testimonial-submit-status"),d=new FormData(form),photo=d.get("photo");status.className="testimonial-submit-status";status.textContent="";
 if(photo instanceof File&&photo.size>0){if(!["image/jpeg","image/png","image/webp"].includes(photo.type)){status.textContent="Photo must be a JPG, PNG or WebP image.";status.classList.add("is-error");return;}if(photo.size>3*1024*1024){status.textContent="Photo must be no larger than 3 MB.";status.classList.add("is-error");return;}}
 d.append("action","submit");button.disabled=true;button.textContent="Submitting...";
 try{const res=await fetch(endpoint,{method:"POST",headers:requestHeaders,body:d});const out=await res.json();if(!res.ok||!out.success)throw Error(out.message||"Submission failed. Please try again.");status.textContent=out.message||"Thank you. Your testimonial has been submitted for review.";status.classList.add("is-success");form.reset();}
 catch(err){status.textContent=err.message||"We could not submit your testimonial. Please try again.";status.classList.add("is-error");}
 finally{button.disabled=false;button.textContent="Submit Testimonial";}}
function initialise(){const target=document.getElementById("testimonial-list");if(target&&!target.dataset.loaded){target.dataset.loaded="true";load();}}
document.addEventListener("submit",event=>{if(event.target&&event.target.id==="testimonial-submit-form")submit(event);});
document.addEventListener("DOMContentLoaded",()=>{initialise();const observer=new MutationObserver(initialise);observer.observe(document.getElementById("content-area")||document.body,{childList:true,subtree:true});});
})();