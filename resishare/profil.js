var $=function(s){return document.querySelector(s)},rate=0;
function toast(t){var e=$("#toast");e.textContent=t;e.style.display="block";setTimeout(function(){e.style.display="none"},2200)}
function list(){var a=$("#rs .on").dataset.s==="a";
var L=a?[["Wiertarka udarowa","3–5 maja","Potwierdzona"],["Rzutnik","15 maja","Oczekuje na zgodę"]]:[["Drabina 3 m","2–3 kwietnia","Zwrócono na czas"],["Kosiarka","10 marca","Zwrócono z 1 dniem opóźnienia"]];
$("#rl").innerHTML=L.map(function(r){return '<div class="card row" style="margin-bottom:.5rem"><div><b>'+r[0]+'</b><div class="mute">'+r[1]+'</div></div><span class="tag">'+r[2]+'</span></div>'}).join("");
$("#rate").hidden=a}
function stars(){$("#stars").innerHTML=[1,2,3,4,5].map(function(i){return '<button data-s="'+i+'" aria-label="'+i+' z 5" style="background:none;border:0;color:inherit;font-size:inherit;cursor:pointer;padding:0 2px">'+(i<=rate?'★':'☆')+'</button>'}).join("")}
$("#rs").addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;
document.querySelectorAll("#rs button").forEach(function(x){x.classList.remove("on")});b.classList.add("on");list()});
$("#stars").addEventListener("click",function(e){var b=e.target.closest("button");if(b){rate=+b.dataset.s;stars()}});
$("#rsend").addEventListener("click",function(){if(!rate){toast("Wybierz liczbę gwiazdek");return}toast("Dziękujemy za ocenę");rate=0;stars();$("#rc").value=""});
list();stars();
