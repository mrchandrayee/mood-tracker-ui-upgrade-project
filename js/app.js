const moodNames=["Very Sad","Sad","Okay","Happy","Very Happy"];
const basicMoodButtons=[...document.querySelectorAll("#basicMoods [data-mood]")];
const premiumMoodButtons=[...document.querySelectorAll("#premiumMoods [data-mood]")];
const basicCategoryButtons=[...document.querySelectorAll("#basicCategories [data-category]")];
const premiumCategoryButtons=[...document.querySelectorAll("#premiumCategories [data-category]")];
const toast=document.querySelector("#toast");
let toastTimer;
const selection={basicMood:"Very Happy",premiumMood:"Okay",basicCategory:"Sleep",premiumCategory:"Health"};
function notify(message){
 toast.textContent=message;toast.classList.add("show");
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),1900);
}
function setActive(buttons,selected,attribute){
 buttons.forEach(button=>button.classList.toggle("active",button.dataset[attribute]===selected));
}
basicMoodButtons.forEach(button=>button.addEventListener("click",()=>{
 selection.basicMood=button.dataset.mood;setActive(basicMoodButtons,selection.basicMood,"mood");
}));
premiumMoodButtons.forEach(mood=>mood.addEventListener("click",()=>{
 premiumMoodButtons.forEach(item=>item.classList.remove("active"));
 mood.classList.add("active");selection.premiumMood=mood.dataset.mood;
}));
basicCategoryButtons.forEach(button=>button.addEventListener("click",()=>{
 selection.basicCategory=button.dataset.category;setActive(basicCategoryButtons,selection.basicCategory,"category");
}));
premiumCategoryButtons.forEach(button=>button.addEventListener("click",()=>{
 selection.premiumCategory=button.dataset.category;setActive(premiumCategoryButtons,selection.premiumCategory,"category");
}));
const premiumNote=document.querySelector("#premiumNote");
premiumNote.addEventListener("input",()=>document.querySelector("#charCount").textContent=premiumNote.value.length);
document.querySelector("#moodDate").value=new Date().toISOString().slice(0,10);
function logMood(kind){
 const mood=selection[kind+"Mood"];
 const category=selection[kind+"Category"];
 const note=document.querySelector(kind==="basic"?"#basicNote":"#premiumNote").value.trim();
 const date=document.querySelector("#moodDate").value;
 const record={mood,category,note,date,loggedAt:new Date().toISOString()};
 try{
  const records=JSON.parse(localStorage.getItem("moodTrackerEntries")||"[]");
  records.push(record);localStorage.setItem("moodTrackerEntries",JSON.stringify(records.slice(-100)));
 }catch{}
 const feedback=document.querySelector(kind==="basic"?"#basicFeedback":"#premiumFeedback");
 feedback.textContent=`✓ ${mood} mood logged under ${category}`;
 document.querySelector("#todayMood").textContent=`${mood} · logged just now`;
 notify(`${mood} mood logged successfully`);
}
document.querySelector("#basicSubmit").addEventListener("click",()=>logMood("basic"));
document.querySelector("#premiumSubmit").addEventListener("click",()=>logMood("premium"));
