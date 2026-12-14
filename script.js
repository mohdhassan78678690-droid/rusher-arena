
const SUPABASE_URL = "https://peatduibvcekbeyojdjh.supabase.co/rest/v1/";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBlYXRkdWlidmNla2JleW9qZGpoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcyNjk3ODAsImV4cCI6MjExMjg0NTc4MH0.5DofB8kaBFMMpX8KQkzOkchJmGHRZCtqvGQmCGGH1KM";

async function registerPlayer(player) {
  const response = await fetch(
    `${SUPABASE_URL}/rest/v1/registrations`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "apikey": SUPABASE_KEY,
        "Authorization": `Bearer ${SUPABASE_KEY}`,
        "Prefer": "return=representation"
      },
      body: JSON.stringify({
        player_name: player.name,
        ff_uid: player.uid,
        phone: player.phone,
        tournament: player.tournament,
        status: "Pending"
      })
    }
  );

  if (!response.ok) {
    throw new Error("Registration failed");
  }

  return await response.json();
}

document.getElementById("regForm").addEventListener("submit", async function(e) {
  e.preventDefault();

  const message = document.getElementById("message");
  const button = this.querySelector("button[type='submit']");

  const player = {
    name: document.getElementById("name").value,
    uid: document.getElementById("uid").value,
    phone: document.getElementById("phone").value,
    tournament: document.getElementById("mode").value
  };

  button.disabled = true;
  message.textContent = "Submitting...";

  try {
    await registerPlayer(player);
    message.textContent = "Registration submitted successfully!";
    this.reset();
  } catch (error) {
    message.textContent = "Registration failed. Please try again.";
    console.error(error);
  } finally {
    button.disabled = false;
  }
});
