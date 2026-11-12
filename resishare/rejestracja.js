import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

var g = function(i) { return document.getElementById(i) };

g("f").addEventListener("submit", async function(e) {
  e.preventDefault();
  var m = "";
  var name = g("nm").value.trim();
  var em = g("em").value.trim();
  var pw = g("pw").value;
  var pw2 = g("pw2").value;
  var code = g("code").value.trim();
  var ok = g("ok").checked;

  if (!name) m = "Podaj imię i nazwisko.";
  else if (em.indexOf("@") < 1) m = "Podaj poprawny adres e-mail.";
  else if (pw.length < 8) m = "Hasło musi mieć co najmniej 8 znaków.";
  else if (pw !== pw2) m = "Hasła nie są takie same.";
  else if (!code) m = "Podaj kod zaproszenia do osiedla.";
  else if (!ok) m = "Zaakceptuj regulamin.";

  g("err").textContent = m;
  if (m) return;

  const btn = g("f").querySelector("button[type='submit']");
  btn.disabled = true;
  btn.textContent = "Tworzenie konta...";

  const { data, error } = await supabase.auth.signUp({
    email: em,
    password: pw,
    options: {
      data: {
        full_name: name,
        invite_code: code
      }
    }
  });

  // TUTAJ jest właściwe miejsce na logowanie odpowiedzi:
  console.log("Odpowiedź z Supabase - data:", data);
  console.log("Odpowiedź z Supabase - error:", error);

  if (error) {
    g("err").textContent = "Błąd rejestracji: " + error.message;
    btn.disabled = false;
    btn.textContent = "Utwórz konto";
    return;
  }

  location.href = "panel.html";
});