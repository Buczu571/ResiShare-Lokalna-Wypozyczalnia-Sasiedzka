var E={"Narzędzia":"🛠️","Ogród":"🌱","Sprzęt":"📽️","Dom":"🧹","Inne":"📦"},g=function(i){return document.getElementById(i)};
g("f").addEventListener("submit",function(e){e.preventDefault();var n=g("nn").value.trim();
if(!n){g("err").textContent="Podaj nazwę przedmiotu.";return}
DB.addItem({room:ROOM,emoji:E[g("nc").value],name:n,cat:g("nc").value,owner:"Jan (Ty)",rating:0,desc:g("nd").value.trim()||"Brak opisu.",mine:true});
location.href="panel.html"});
