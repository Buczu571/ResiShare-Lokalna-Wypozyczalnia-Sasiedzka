/* "Baza" w przeglądarce (localStorage). Później zastąpi ją Supabase. */
var DB=(function(){
var P="resishare_",M=["stycznia","lutego","marca","kwietnia","maja","czerwca","lipca","sierpnia","września","października","listopada","grudnia"];
function g(k,d){try{var v=localStorage.getItem(P+k);return v?JSON.parse(v):d}catch(e){return d}}
function s(k,v){try{localStorage.setItem(P+k,JSON.stringify(v))}catch(e){}}
function iso(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function plus(n){var d=new Date();d.setDate(d.getDate()+n);return iso(d)}
function uid(){return "x"+Date.now().toString(36)+Math.floor(Math.random()*1e4).toString(36)}
function seed(){if(g("seeded",0))return;var R="Osiedle Lipowa";
var S=[["🛠️","Wiertarka udarowa","Narzędzia","Anna (kl. B)",4.9,"Bosch, komplet wierteł. Zwrot czysty."],
["💦","Myjka ciśnieniowa","Ogród","Marek (dom 7)",4.6,"Karcher K5. Przewód 8 m. Własna woda."],
["🪜","Drabina 3 m","Narzędzia","Ewa (kl. A)",4.8,"Aluminiowa, składana."],
["📽️","Rzutnik","Sprzęt","Piotr (kl. C)",4.4,"Full HD, pilot i kabel HDMI."],
["🌱","Kosiarka","Ogród","Marek (dom 7)",4.7,"Elektryczna, kosz 40 l."],
["🧹","Odkurzacz piorący","Dom","Ewa (kl. A)",4.5,"Do dywanów i tapicerki."]];
s("items",S.map(function(x,i){return{id:"s"+i,room:R,emoji:x[0],name:x[1],cat:x[2],owner:x[3],rating:x[4],desc:x[5],mine:false}}));
var V=[["s0",3,5,"Jan","Potwierdzona"],["s1",8,10,"Marek","Potwierdzona"],["s3",10,10,"Jan","Oczekuje na zgodę"],["s4",14,15,"Piotr","Potwierdzona"]];
s("resv",V.map(function(x,i){return{id:"r"+i,itemId:x[0],room:R,from:plus(x[1]),to:plus(x[2]),by:x[3],status:x[4],note:""}}));
s("seeded",1)}
function seed2(){
if(!g("rooms",0))s("rooms",[{id:"p1",name:"Osiedle Lipowa",emoji:"🏘️"},{id:"p2",name:"Osiedle Klonowe",emoji:"🏡"},{id:"p3",name:"Rodzina i znajomi",emoji:"👨‍👩‍👧"}]);
if(!g("users",0))s("users",[["Jan Kowalski","jan@osiedle.pl"],["Anna Nowak","anna@osiedle.pl"],["Marek Wiśniewski","marek@osiedle.pl"],["Ewa Lis","ewa@osiedle.pl"],["Piotr Zieliński","piotr@osiedle.pl"]].map(function(u,i){return{id:"u"+i,name:u[0],email:u[1],status:"Aktywny"}}))}
seed();seed2();
return{
rooms:function(){return g("rooms",[])},
addRoom:function(n){var a=g("rooms",[]);a.push({id:uid(),name:n,emoji:"🏠"});s("rooms",a)},
delRoom:function(id){var a=g("rooms",[]),r=a.filter(function(x){return x.id===id})[0];if(!r)return;s("rooms",a.filter(function(x){return x.id!==id}));
s("items",g("items",[]).filter(function(i){return i.room!==r.name}));s("resv",g("resv",[]).filter(function(v){return v.room!==r.name}))},
allItems:function(){return g("items",[])},
delItem:function(id){s("items",g("items",[]).filter(function(i){return i.id!==id}));s("resv",g("resv",[]).filter(function(r){return r.itemId!==id}))},
users:function(){return g("users",[])},
addUser:function(n,e){var a=g("users",[]);if(!a.some(function(u){return u.email===e}))a.push({id:uid(),name:n,email:e,status:"Aktywny"});s("users",a)},
setUser:function(id,st){var a=g("users",[]);a.forEach(function(u){if(u.id===id)u.status=st});s("users",a)},
delUser:function(id){s("users",g("users",[]).filter(function(u){return u.id!==id}))},
isBlocked:function(e){return g("users",[]).some(function(u){return u.email===e&&u.status==="Zablokowany"})},
esc:function(t){var d=document.createElement("div");d.textContent=t==null?"":t;return d.innerHTML},
items:function(room){return g("items",[]).filter(function(i){return i.room===room})},
item:function(id){return g("items",[]).filter(function(i){return i.id===id})[0]},
addItem:function(o){var a=g("items",[]);o.id=uid();a.unshift(o);s("items",a);return o},
resv:function(){return g("resv",[])},
addResv:function(o){var a=g("resv",[]);o.id=uid();a.push(o);s("resv",a);return o},
setStatus:function(id,st){var a=g("resv",[]);a.forEach(function(r){if(r.id===id)r.status=st});s("resv",a)},
delResv:function(id){s("resv",g("resv",[]).filter(function(r){return r.id!==id}))},
active:function(r){return r.status!=="Odrzucona"},
overlaps:function(itemId,from,to){return g("resv",[]).some(function(r){return r.itemId===itemId&&r.status!=="Odrzucona"&&r.from<=to&&r.to>=from})},
iso:iso,today:function(){return iso(new Date())},
fmt:function(f,t){var a=f.split("-"),b=t.split("-"),da=+a[2],db=+b[2],ma=M[+a[1]-1],mb=M[+b[1]-1];
if(f===t)return da+" "+ma;if(ma===mb&&a[0]===b[0])return da+"–"+db+" "+ma;return da+" "+ma+" – "+db+" "+mb}}})();
