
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

