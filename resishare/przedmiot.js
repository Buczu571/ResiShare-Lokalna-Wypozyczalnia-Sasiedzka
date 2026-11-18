var g=function(i){return document.getElementById(i)},id=new URLSearchParams(location.search).get("id"),it=DB.item(id);
if(!it)location.replace("panel.html");
var N=["styczeń","luty","marzec","kwiecień","maj","czerwiec","lipiec","sierpień","wrzesień","październik","listopad","grudzień"],
now=new Date(),y=now.getFullYear(),m=now.getMonth(),sel=[];
g("dn").textContent=it.name;g("dt").textContent=it.cat;g("dd").textContent=it.desc;
g("dw").innerHTML='Właściciel: <b>'+DB.esc(it.owner)+'</b> · ocena <span class="stars">'+(it.rating?'★ '+it.rating:'brak ocen')+'</span>';
function toast(t){var e=g("toast");e.textContent=t;e.style.display="block";setTimeout(function(){e.style.display="none"},2200)}
function busy(){var b={};DB.resv().filter(function(r){return r.itemId===id&&DB.active(r)}).forEach(function(r){
var d=new Date(r.from+"T00:00:00"),e=new Date(r.to+"T00:00:00");while(d<=e){b[DB.iso(d)]=1;d.setDate(d.getDate()+1)}});return b}
function draw(){var b=busy(),t=DB.today(),first=(new Date(y,m,1).getDay()+6)%7,days=new Date(y,m+1,0).getDate();
g("mon").textContent=N[m]+" "+y;
var h=["Pn","Wt","Śr","Cz","Pt","So","Nd"].map(function(x){return '<span class="h">'+x+'</span>'}).join("");
for(var i=0;i<first;i++)h+='<i></i>';
for(var d=1;d<=days;d++){var k=DB.iso(new Date(y,m,d)),bu=b[k],past=k<t,on=sel.length&&k>=sel[0]&&k<=(sel[1]||sel[0]);
h+='<button data-k="'+k+'" class="'+(bu?'busy ':'')+(on?'sel':'')+'"'+((bu||past)?' disabled':'')+'>'+d+'</button>'}
g("cal").innerHTML=h;
g("rng").textContent=sel.length?"Wybrano: "+DB.fmt(sel[0],sel[1]||sel[0]):"Kliknij dzień początku i końca. Czerwone dni są zajęte.";
g("book").disabled=!sel.length}
g("cal").addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;var k=b.dataset.k;
if(sel.length!==1||k<sel[0])sel=[k];
else if(DB.overlaps(id,sel[0],k)){toast("W tym zakresie są zajęte dni");sel=[k]}
else sel.push(k);draw()});
g("pm").addEventListener("click",function(){m--;if(m<0){m=11;y--}draw()});
g("nm").addEventListener("click",function(){m++;if(m>11){m=0;y++}draw()});
g("book").addEventListener("click",function(){var f=sel[0],t=sel[1]||sel[0];
if(DB.overlaps(id,f,t)){toast("Ten termin jest już zajęty");return}
DB.addResv({itemId:id,room:ROOM,from:f,to:t,by:"Jan",status:"Oczekuje na zgodę",note:g("note").value.trim()});
toast("Wysłano prośbę o rezerwację");g("book").disabled=true;setTimeout(function(){location.href="rezerwacje.html"},900)});
draw();
