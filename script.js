// APPROACH: Toggle visibility of the "moreInfo" div when button is clicked
const btn = document.getElementById("toggleBtn");
const moreInfo = document.getElementById("moreInfo");

btn.addEventListener("click", function() {
  if (moreInfo.style.display === "none") {
    moreInfo.style.display = "block";
    btn.textContent = "Show Less";
  } else {
    moreInfo.style.display = "none";
    btn.textContent = "Show More About Me";
  }
});
// DEBUG VERSION - TO FIND THE ERROR
const quoteLoading = document.getElementById('quote-loading');
const quoteWidget = document.getElementById('quote-widget');
const quoteText = document.querySelector('.quote-text');
const quoteAuthor = document.querySelector('.quote-author');
const quoteError = document.getElementById('quote-error');
const newQuoteBtn = document.getElementById('new-quote');

async function fetchQuote() {
  quoteLoading.style.display = 'block';
  quoteWidget.style.display = 'none';
  quoteError.style.display = 'none';

  try {
    const res = await fetch('https://dummyjson.com/quotes/random');
    console.log("Status:", res.status) // add this
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    console.log("Data:", data) // add this
    
    quoteText.textContent = `"${data.quote}"`;
    quoteAuthor.textContent = `- ${data.author}`;
    
    quoteLoading.style.display = 'none';
    quoteWidget.style.display = 'block';
  } catch (error) {
    quoteLoading.style.display = 'none';
    quoteError.style.display = 'block';
    quoteError.textContent = '❌ Failed to load quote: ' + error.message; // shows real error
    console.error(error);
  }
}

fetchQuote(); // load on start
newQuoteBtn.addEventListener('click', fetchQuote);