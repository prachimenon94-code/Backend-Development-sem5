// PBL Activity: Library Book Management Utility

const library = [];

function addBook(title, author) {
  const book = { title, author };
  library.push(book);
  return book;
}

function findBook(title) {
  return library.find((book) => book.title.toLowerCase() === title.toLowerCase()) || null;
}

// Node.js Verification
addBook('Clean Code', 'Robert C. Martin');
addBook('You Don\'t Know JS', 'Kyle Simpson');
addBook('Designing Data-Intensive Applications', 'Martin Kleppmann');

console.log('--- Library Inventory ---');
console.log(library);

console.log('\n--- Find Book: "Clean Code" ---');
console.log(findBook('Clean Code'));

console.log('\n--- Find Book: "Missing Book" ---');
console.log(findBook('Missing Book'));
