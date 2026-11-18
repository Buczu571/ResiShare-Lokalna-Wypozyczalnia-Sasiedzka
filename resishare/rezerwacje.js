var g=function(i){return document.getElementById(i)};
function row(r,it,btns,who){return '<div class="card row" style="margin-bottom:.6rem"><div><b>'+DB.esc(it.name)+'</b><div class="mute">'+DB.fmt(r.from,r.to)+' · '+DB.esc(who)+(r.note?' · „'+DB.esc(r.note)+'”':'')+'</div></div><div class="row"><span class="tag'+(r.status==="Odrzucona"?' no':'')+'">'+r.status+'</span>'+btns+'</div></div>'}
function draw(){var R=DB.resv().filter(function(r){return r.room===ROOM}),t=DB.today();
var mine=R.filter(function(r){return r.by==="Jan"&&DB.item(r.itemId)}).sort(function(a,b){return a.from<b.from?-1:1});
g("mine").innerHTML=mine.length?mine.map(function(r){var it=DB.item(r.itemId),can=r.to>=t&&r.status!=="Odrzucona";
return row(r,it,can?'<button class="btn ghost sm" data-c="'+r.id+'">Anuluj</button>':'',it.owner)}).join(""):'<p class="empty">Nie masz jeszcze rezerwacji. <a href="panel.html">Wybierz przedmiot</a>.</p>';
var inc=R.filter(function(r){var it=DB.item(r.itemId);return it&&it.mine&&r.status==="Oczekuje na zgodę"});
g("inc").innerHTML=inc.length?inc.map(function(r){return row(r,DB.item(r.itemId),'<button class="btn sm" data-a="'+r.id+'">Zatwierdź</button><button class="btn ghost sm" data-d="'+r.id+'">Odrzuć</button>',r.by)}).join(""):'<p class="empty">Brak oczekujących próśb. Dodaj własny przedmiot, aby je tu zobaczyć.</p>'}
document.querySelector("main").addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;
if(b.dataset.c)DB.delResv(b.dataset.c);else if(b.dataset.a)DB.setStatus(b.dataset.a,"Potwierdzona");else if(b.dataset.d)DB.setStatus(b.dataset.d,"Odrzucona");else return;draw()});
draw();
