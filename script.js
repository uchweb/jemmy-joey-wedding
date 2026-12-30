const openButton = document.getElementById("openEnvelope");
const envelope = document.querySelector(".envelope");
const envelopeScreen = document.getElementById("envelopeScreen");
const siteContent = document.getElementById("siteContent");
const music = document.getElementById("weddingMusic");
const musicToggle = document.getElementById("musicToggle");
let opened = false;

openButton.addEventListener("click", () => {
  if (opened) return;
  opened = true;
  envelope.classList.add("open");
  setTimeout(() => {
    envelopeScreen.classList.add("hidden");
    siteContent.classList.remove("hidden");
    window.scrollTo({top: 0, behavior: "smooth"});
  }, 1050);
});

musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicToggle.innerHTML = "♫ <span>Pause music</span>";
      musicToggle.setAttribute("aria-label", "Pause wedding music");
    } catch (e) {
      alert("Please add your authorised wedding music recording at assets/audio/dandelions-authorised.mp3, then refresh the page.");
    }
  } else {
    music.pause();
    musicToggle.innerHTML = "♫ <span>Play music</span>";
    musicToggle.setAttribute("aria-label", "Play wedding music");
  }
});

const weddingDate = new Date("2027-02-27T09:00:00+01:00").getTime();
function updateCountdown() {
  const remaining = weddingDate - Date.now();
  if (remaining <= 0) {
    ["days","hours","minutes","seconds"].forEach(id => document.getElementById(id).textContent = "0");
    return;
  }
  document.getElementById("days").textContent = Math.floor(remaining / 86400000);
  document.getElementById("hours").textContent = Math.floor((remaining % 86400000) / 3600000);
  document.getElementById("minutes").textContent = Math.floor((remaining % 3600000) / 60000);
  document.getElementById("seconds").textContent = Math.floor((remaining % 60000) / 1000);
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Paste the public Google Forms URL between the quotation marks below.
const RSVP_FORM_URL = "https://forms.gle/9Ckxf3zv4rYomgEd7";
const rsvpLink = document.getElementById("rsvpLink");
if (RSVP_FORM_URL) {
  rsvpLink.href = RSVP_FORM_URL;
} else {
  rsvpLink.addEventListener("click", event => {
    event.preventDefault();
    alert("The RSVP form link has not been added yet. Add it in script.js and publish again.");
  });
}
