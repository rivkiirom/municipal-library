// Book search: shows only the books whose title contains the typed text.

const searchInput = document.getElementById('search');
const searchForm = searchInput.closest('form');
const books = document.querySelectorAll('figure.book-card');
const rows = document.querySelectorAll('main .big-link');

const noResults = document.createElement('p');
noResults.textContent = 'לא נמצאו ספרים';
noResults.style.display = 'none';
document.querySelector('main').append(noResults);

function filterBooks() {
  const query = searchInput.value.trim();

  books.forEach((book) => {
    const matches = book.textContent.includes(query);
    book.style.display = matches ? '' : 'none';
  });

  // Hide a row when all its books are hidden, so no empty gaps remain.
  let visibleRows = 0;
  rows.forEach((row) => {
    const hasVisibleBook = [...row.querySelectorAll('figure.book-card')]
      .some((book) => book.style.display !== 'none');
    row.style.display = hasVisibleBook ? '' : 'none';
    if (hasVisibleBook) visibleRows++;
  });

  noResults.style.display = visibleRows === 0 ? '' : 'none';
}

searchInput.addEventListener('input', filterBooks);

// The search button and Enter filter the page instead of reloading it.
searchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  filterBooks();
});
