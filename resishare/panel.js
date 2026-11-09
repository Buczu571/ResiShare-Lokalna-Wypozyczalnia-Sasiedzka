/* Dane przykładowe – później zastąpi je zapytanie do bazy (Supabase) */
var ITEMS=[["🛠️","Wiertarka udarowa","Narzędzia","Anna (kl. B)","4.9"],["💦","Myjka ciśnieniowa","Ogród","Marek (dom 7)","4.6"],
["🪜","Drabina 3 m","Narzędzia","Ewa (kl. A)","4.8"],["📽️","Rzutnik","Sprzęt","Piotr (kl. C)","4.4"],
["🌱","Kosiarka","Ogród","Marek (dom 7)","4.7"],["🧹","Odkurzacz piorący","Dom","Ewa (kl. A)","4.5"]];
var grid=document.getElementById("grid"),q=document.getElementById("q");
function render(){var s=q.value.toLowerCase();
var l=ITEMS.filter(function(i){return i[1].toLowerCase().indexOf(s)>-1});
grid.innerHTML=l.length?l.map(function(i){return '<article class="card"><div class="thumb">'+i[0]+'</div><h3>'+i[1]+'</h3><div class="mute">'+i[3]+'</div><div class="row" style="margin:.4rem 0"><span class="stars">★ '+i[4]+'</span><span class="tag">'+i[2]+'</span></div><a class="btn" style="width:100%;text-align:center" href="#">Zarezerwuj</a></article>'}).join(""):'<p class="mute">Brak wyników.</p>'}
q.addEventListener("input",render);render();
