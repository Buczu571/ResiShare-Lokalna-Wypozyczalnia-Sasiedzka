var $=function(s){return document.querySelector(s)};
function draw(){var R=DB.rooms();
$("#rooms").innerHTML=R.length?R.map(function(r,i){return '<article class="card"><div class="thumb">'+DB.esc(r.emoji)+'</div><h3>'+DB.esc(r.name)+'</h3><p class="mute">'+DB.items(r.name).length+' przedmiotów</p><button class="btn" data-i="'+i+'" style="width:100%">Wybierz pokój</button></article>'}).join(""):'<p class="empty">Brak pokojów. Utwórz pierwszy.</p>'}
function pick(name){try{localStorage.setItem("resishare_room",name)}catch(e){}location.href="panel.html"}
$("#rooms").addEventListener("click",function(e){var b=e.target.closest("button");if(b)pick(DB.rooms()[+b.dataset.i].name)});
$("#nbtn").addEventListener("click",function(){$("#nform").hidden=!$("#nform").hidden});
$("#nsave").addEventListener("click",function(){var n=$("#nn").value.trim();
if(!n){$("#err").textContent="Podaj nazwę pokoju.";return}
DB.addRoom(n);$("#nn").value="";$("#err").textContent="";$("#nform").hidden=true;draw()});
$("#out").addEventListener("click",function(){try{localStorage.removeItem("resishare_room")}catch(e){}});
draw();
