/* Dane przykładowe – później Supabase Realtime */
var THR=[{w:"Anna – Wiertarka",m:[["t","Cześć! Mogę odebrać jutro o 17?"],["m","Jasne, kl. B, 2 piętro."]]},{w:"Marek – Myjka",m:[["t","Czy jest dołączona lanca?"]]}];
var ti=0,$=function(s){return document.querySelector(s)};
function draw(){$("#thr").innerHTML=THR.map(function(t,i){return '<button data-t="'+i+'" class="'+(i===ti?'on':'')+'">'+t.w+'</button>'}).join("");
$("#ct").textContent=THR[ti].w;
$("#msgs").innerHTML=THR[ti].m.map(function(m){var d=document.createElement("div");d.className="m"+(m[0]==="m"?" me":"");d.textContent=m[1];return d.outerHTML}).join("");
var e=$("#msgs");e.scrollTop=e.scrollHeight}
function send(){var t=$("#mi").value.trim();if(!t)return;THR[ti].m.push(["m",t]);$("#mi").value="";draw()}
$("#thr").addEventListener("click",function(e){var b=e.target.closest("button");if(b){ti=+b.dataset.t;draw()}});
$("#send").addEventListener("click",send);
$("#mi").addEventListener("keydown",function(e){if(e.key==="Enter")send()});
draw();
