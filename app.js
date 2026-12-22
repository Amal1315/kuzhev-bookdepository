// BookDepository: книги, которые я хочу прочитать.
// Книги идут по датам, как записи в календаре. У каждого месяца свой раздел.

const startBooks = [
  // название, дата начала, время, прочитана ли
  ['Капитанская дочка', '2026-10-03', '18:00', true],
  ['Собачье сердце', '2026-10-24', '20:00', true],
  ['Робинзон Крузо', '2026-11-14', '19:00', true],
  ['Граф Монте-Кристо', '2026-12-01', '21:00', false],
  ['Гарри Поттер и философский камень', '2026-12-30', '12:00', false],
  ['Чистый код', '2027-01-11', '17:30', false]
];

const lab = new BookLab('kuzhev.bookdepository', startBooks);

const monthText = date => {
  const text = dateText(date, { month: 'long', year: 'numeric' });
  return text[0].toUpperCase() + text.slice(1);
};

new BookScreen(lab, (books, open) => {
  // Копия списка по порядку дат, сам список не меняется
  const byDate = [...books].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  const months = document.getElementById('months');
  months.replaceChildren();

  let month = '';
  for (const book of byDate) {
    if (monthText(book.date) !== month) {
      month = monthText(book.date);
      const heading = document.createElement('h2');
      heading.textContent = month;
      months.append(heading);
    }

    const row = document.createElement('button');
    row.type = 'button';
    row.className = book.read ? 'day done' : 'day';
    const number = document.createElement('span');
    number.className = 'number';
    number.textContent = book.date ? Number(book.date.slice(8)) : '?';
    const words = document.createElement('span');
    const title = document.createElement('b');
    title.textContent = bookTitle(book);
    const state = document.createElement('small');
    state.textContent = (book.time ? book.time + ', ' : '') + (book.read ? 'прочитана' : 'в планах');
    words.append(title, state);
    row.append(number, words);
    if (book.read) row.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 13 5 5L20 6"/></svg>');
    row.onclick = () => open(book.id);
    months.append(row);
  }
});
