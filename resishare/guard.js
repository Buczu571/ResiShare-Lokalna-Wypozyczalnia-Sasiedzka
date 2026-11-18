/* Pamięta wybrany pokój (osiedle). Później: zapis w bazie / Supabase. */
var ROOM=null;
try{ROOM=localStorage.getItem("resishare_room")}catch(e){}
if(!ROOM)location.replace("pokoje.html");
document.addEventListener("DOMContentLoaded",function(){
document.querySelectorAll("[data-room]").forEach(function(e){e.textContent=ROOM});
document.querySelectorAll('a[href="index.html"]').forEach(function(a){a.addEventListener("click",function(){try{localStorage.removeItem("resishare_room")}catch(e){}})})});
