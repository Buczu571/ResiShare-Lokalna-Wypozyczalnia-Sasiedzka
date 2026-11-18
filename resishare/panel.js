var q=document.getElementById("q"),grid=document.getElementById("grid"),all=DB.items(ROOM);
document.getElementById("s1").textContent=all.length;
document.getElementById("s2").textContent=DB.resv().filter(function(r){return r.room===ROOM&&r.by==="Jan"&&DB.active(r)&&r.to>=DB.today()}).length;
function render(){var s=q.value.toLowerCase();
var l=all.filter(function(i){return i.name.toLowerCase().indexOf(s)>-1});
if(!l.length){grid.innerHTML='<p class="empty">'+(all.length?'Brak wyników.':'W tym pokoju nie ma jeszcze przedmiotów. Dodaj pierwszy!')+'</p>';return}
grid.innerHTML=l.map(function(i){return '<article class="card"><div class="thumb">'+DB.esc(i.emoji)+'</div><h3>'+DB.esc(i.name)+'</h3><div class="mute">'+DB.esc(i.owner)+'</div><div class="row" style="margin:.4rem 0"><span class="stars">'+(i.rating?'★ '+i.rating:'Nowy')+'</span><span class="tag">'+DB.esc(i.cat)+'</span></div><a class="btn" style="width:100%;text-align:center" href="przedmiot.html?id='+i.id+'">Zarezerwuj</a></article>'}).join("")}
q.addEventListener("input",render);render();
