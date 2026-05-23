const API_URL = "https://dummyjson.com/quotes";

const track = document.getElementById("quotesTrack");

let page = 1;
const limit = 10;
let isLoading = false;

async function fetchQuotes() {
  if (isLoading) return;

  isLoading = true;

  try {
    const skip = (page - 1) * limit;

    const response = await fetch(
      `${API_URL}?limit=${limit}&skip=${skip}`
    );

    const data = await response.json();

    displayQuotes(data.quotes);

    page++;
  } catch (error) {
    console.error("Error fetching quotes:", error);
  }

  isLoading = false;
}

function displayQuotes(quotes) {
  quotes.forEach((item) => {
    const card = document.createElement("div");

    card.classList.add("quote-card");

    card.innerHTML = `
      <div class="quote-text">“${item.quote}”</div>
      <div class="quote-author">— ${item.author}</div>
    `;

    track.appendChild(card);
  });
}

function autoLoadQuotes() {
  setInterval(() => {
    fetchQuotes();
  }, 6000);
}
fetchQuotes();
autoLoadQuotes();