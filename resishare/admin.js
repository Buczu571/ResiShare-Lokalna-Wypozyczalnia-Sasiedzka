var ok=false;try{ok=sessionStorage.getItem("resishare_admin")==="1"}catch(e){}
if(!ok)location.replace("logowanie.html");
var E=DB.esc,tab="ov",A=document.getElementById("adm");
function tbl(h,rows,empty){return rows.length?'<div class="tw"><table><thead><tr>'+h.map(function(x){return '<th>'+x+'</th>'}).join("")+'</tr></thead><tbody>'+rows.map(function(r){return '<tr>'+r.map(function(c){return '<td>'+c+'</td>'}).join("")+'</tr>'}).join("")+'</tbody></table></div>':'<p class="empty">'+empty+'</p>'}
function b(act,id,txt,cls){return '<button class="btn sm '+(cls||'ghost')+'" data-a="'+act+'" data-id="'+id+'">'+txt+'</button>'}
function iname(id){var i=DB.item(id);return i?E(i.name):"(usunięty)"}
function draw(){var h="",R=DB.rooms(),I=DB.allItems(),V=DB.resv(),U=DB.users();
if(tab==="ov"){h='<div class="stats"><div class="card"><b>'+R.length+'</b>pokoje</div><div class="card"><b>'+I.length+'</b>przedmioty</div><div class="card"><b>'+U.length+'</b>użytkownicy</div><div class="card"><b>'+V.length+'</b>rezerwacje</div><div class="card"><b>'+V.filter(function(r){return r.status==="Oczekuje na zgodę"}).length+'</b>oczekujące</div></div>'}
else if(tab==="rooms"){h='<div class="row" style="justify-content:flex-start;margin-bottom:1rem"><input id="nr" placeholder="Nazwa nowego pokoju" aria-label="Nazwa pokoju" style="max-width:300px"><button class="btn" data-a="addRoom">Dodaj pokój</button></div>'+
tbl(["Pokój","Przedmioty","Akcje"],R.map(function(r){return [E(r.emoji+" "+r.name),DB.items(r.name).length,b("delRoom",r.id,"Usuń","del")]}),"Brak pokojów.")}
else if(tab==="items"){h=tbl(["Przedmiot","Kategoria","Pokój","Właściciel","Akcje"],I.map(function(i){return [E(i.emoji+" "+i.name),E(i.cat),E(i.room),E(i.owner),b("delItem",i.id,"Usuń","del")]}),"Brak przedmiotów.")}
else if(tab==="resv"){h=tbl(["Przedmiot","Termin","Kto","Status","Akcje"],V.map(function(r){var p=r.status==="Oczekuje na zgodę";
return [iname(r.itemId)+'<div class="mute">'+E(r.room)+'</div>',DB.fmt(r.from,r.to),E(r.by),'<span class="tag'+(r.status==="Odrzucona"?' no':'')+'">'+r.status+'</span>',(p?b("ok",r.id,"Zatwierdź","")+b("no",r.id,"Odrzuć"):"")+b("delResv",r.id,"Usuń","del")]}),"Brak rezerwacji.")}
else{h=tbl(["Imię i nazwisko","E-mail","Status","Akcje"],U.map(function(u){var bl=u.status==="Zablokowany";
return [E(u.name),E(u.email),'<span class="tag'+(bl?' no':'')+'">'+u.status+'</span>',b(bl?"unblock":"block",u.id,bl?"Odblokuj":"Zablokuj")+b("delUser",u.id,"Usuń","del")]}),"Brak użytkowników.")}
A.innerHTML=h}
document.getElementById("tabs").addEventListener("click",function(e){var t=e.target.closest("button");if(!t)return;
document.querySelectorAll("#tabs button").forEach(function(x){x.classList.remove("on")});t.classList.add("on");tab=t.dataset.t;draw()});
A.addEventListener("click",function(e){var t=e.target.closest("button");if(!t)return;var a=t.dataset.a,id=t.dataset.id;
if(a==="addRoom"){var n=document.getElementById("nr").value.trim();if(!n)return;DB.addRoom(n)}
else if(a==="delRoom"){if(!confirm("Usunąć pokój razem z jego przedmiotami i rezerwacjami?"))return;DB.delRoom(id)}
else if(a==="delItem"){if(!confirm("Usunąć przedmiot i jego rezerwacje?"))return;DB.delItem(id)}
else if(a==="delResv"){if(!confirm("Usunąć rezerwację?"))return;DB.delResv(id)}
else if(a==="ok")DB.setStatus(id,"Potwierdzona");else if(a==="no")DB.setStatus(id,"Odrzucona");
else if(a==="block")DB.setUser(id,"Zablokowany");else if(a==="unblock")DB.setUser(id,"Aktywny");
else if(a==="delUser"){if(!confirm("Usunąć użytkownika?"))return;DB.delUser(id)}else return;draw()});
document.getElementById("out").addEventListener("click",function(){try{sessionStorage.removeItem("resishare_admin")}catch(e){}});
draw();
