(function(){ "use strict";
const endpoint="https://lbeogliqawtqigipwjuh.supabase.co/functions/v1/website-testimonials";
const anonKey="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxiZW9nbGlxYXd0cWlnaXB3anVoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODcyNzM1NDYsImV4cCI6MjEwMjg0OTU0Nn0.oBIV9Pzi4ajRgwdUt3tWEN1bl1O21TztLd_3hJmsy9M";
const headers={"Content-Type":"application/json",apikey:anonKey,Authorization:"Bearer "+anonKey};
function node(parent,tag,cls,value){const n=document.createElement(tag);if(cls)n.className=cls;n.textContent=value||"";parent.appendChild(n);return n;}
async function load(){const target=document.getElementById("testimonial-list");if(!target)return;try{
const res=await fetch(endpoint,{method:"POST",headers,body:JSON.stringify({action:"public_list"})});const data=await res.json();if(!res.ok||!data.success)throw Error();
target.replaceChildren();if(!data.testimonials.length){node(target,"p","testimonial-empty","Our client testimonials will appear here once approved. We welcome you to share your experience.");return;}
data.testimonials.forEach(item=>{const card=document.createElement("article");card.className="testimonial-card";const icon=node(card,"div","quote-icon","");const i=document.createElement("i");i.className="fa-solid fa-quote-left";icon.appendChild(i);node(card,"blockquote","","“"+item.testimonial+"”");node(card,"div","testimonial-author","— "+item.full_name);const meta=[item.designation,item.organisation].filter(Boolean).join(" · ");if(meta)node(card,"div","testimonial-role",meta);target.appendChild(card);});
}catch(e){target.replaceChildren();node(target,"p","testimonial-empty","Testimonials are temporarily unavailable. Please check back shortly.");console.error("TUPS testimonials:",e);}}
async function submit(e){e.preventDefault();const form=e.currentTarget,button=form.querySelector('button[type="submit"]'),status=document.getElementById("testimonial-submit-status"),d=new FormData(form);
const payload={action:"submit",full_name:d.get("full_name"),organisation:d.get("organisation"),designation:d.get("designation"),email:d.get("email"),testimonial:d.get("testimonial"),website:d.get("website")};
status.className="testimonial-submit-status";status.textContent="";button.disabled=true;button.textContent="Submitting...";
try{const res=await fetch(endpoint,{method:"POST",headers,body:JSON.stringify(payload)});const out=await res.json();if(!res.ok||!out.success)throw Error(out.message||"Submission failed. Please try again.");status.textContent=out.message||"Thank you. Your testimonial has been submitted for review.";status.classList.add("is-success");form.reset();}
catch(err){status.textContent=err.message||"We could not submit your testimonial. Please try again.";status.classList.add("is-error");}
finally{button.disabled=false;button.textContent="Submit Testimonial";}}
function initialise(){const target=document.getElementById("testimonial-list");if(target&&!target.dataset.loaded){target.dataset.loaded="true";load();}}
document.addEventListener("submit",event=>{if(event.target&&event.target.id==="testimonial-submit-form")submit(event);});
document.addEventListener("DOMContentLoaded",()=>{initialise();const observer=new MutationObserver(initialise);observer.observe(document.getElementById("content-area")||document.body,{childList:true,subtree:true});});
})();