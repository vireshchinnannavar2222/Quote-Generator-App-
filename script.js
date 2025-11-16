let quotes = [];

const quoteElement = document.getElementById('quote');
const authorElement = document.getElementById('author');
const newQuoteBtn = document.getElementById('new-quote-btn');

// Fetch quotes from API
async function fetchQuotes() {
    try {
        const response = await fetch('https://type.fit/api/quotes');
        quotes = await response.json();
        displayRandomQuote();
    } catch (error) {
        quoteElement.textContent = 'Failed to load quotes. Please try again later.';
        authorElement.textContent = '';
        console.error('Error fetching quotes:', error);
    }
}

// Display a random quote
function displayRandomQuote() {
    if (quotes.length === 0) return;
    
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const randomQuote = quotes[randomIndex];
    
    quoteElement.textContent = randomQuote.text;
    authorElement.textContent = randomQuote.author 
        ? `— ${randomQuote.author.replace(', type.fit', '')}` 
        : '— Unknown';
}

// Event listener for button
newQuoteBtn.addEventListener('click', displayRandomQuote);

// Load quotes on page load
fetchQuotes();
