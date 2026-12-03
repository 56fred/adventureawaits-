function txt(){const n=$("#cn").value.trim(),m=$("#cm").value.trim();return "Hello Adventureawaits, "+(m||"I would like to ask about your items.")+(n?" – "+n:"")}
document.addEventListener("click",e=>{if(e.target.id==="be")sendMail("Enquiry from website",txt())});
