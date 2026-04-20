import * as fs from 'fs';
import * as path from 'path';

interface Book {
  id: number;
  title: string;
  author: string;
  isbn: string;
  genre: string;
  year: number;
  price: number;
  quantity: number;
  description: string;
}

interface Bookstore {
  bookstore: {
    name: string;
    location: string;
    founded: number;
    books: Book[];
  };
}

// Read the JSON file
const filePath = path.join(__dirname, 'bookstore.json');
const fileContent = fs.readFileSync(filePath, 'utf-8');
const data: Bookstore = JSON.parse(fileContent);

// Extract and display all book titles
console.log('📚 Books in the Bookstore:');
console.log('========================\n');

data.bookstore.books.forEach((book, index) => {
  console.log(`${index + 1}. ${book.title}`);
});

console.log('\n========================');
const firstAuthor = data.bookstore.books[0]?.author ?? 'No books available';
console.log(firstAuthor);

console.log('\n========================');
console.log(`Total books: ${data.bookstore.books.length}`);
