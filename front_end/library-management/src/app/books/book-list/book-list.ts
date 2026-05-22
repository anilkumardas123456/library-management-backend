// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { BookService } from '../../core/services/book.service';
// import { BookForm } from '../book-form/book-form';

// @Component({
//   selector: 'app-book-list',
//   standalone: true,
//   imports: [
//     CommonModule,   // ✅ fixes ngFor, ngIf, date pipe
//     BookForm        // ✅ fixes <app-book-form>
//   ],
//   templateUrl: './book-list.html',
//   styleUrl: './book-list.css'
// })
// export class BookList implements OnInit {

//   books: any[] = [];
//   selectedBook: any = null;
//   showForm = false;

//   constructor(private bookService: BookService) { }

//   ngOnInit(): void {
//     this.loadBooks();
//   }

//   loadBooks() {
//     this.bookService.getBooks().subscribe({
//       next: (res: any) => this.books = res,
//       error: (err) => console.log(err)
//     });
//   }

//   openAdd() {
//     this.selectedBook = null;
//     this.showForm = true;
//   }

//   editBook(book: any) {
//     this.selectedBook = book;
//     this.showForm = true;
//   }

//   deleteBook(id: number) {
//     this.bookService.deleteBook(id).subscribe(() => {
//       this.loadBooks();
//     });
//   }

//   closeForm() {
//     this.showForm = false;
//     this.selectedBook = null;

//     // 🔥 IMPORTANT: force refresh AFTER UI updates
//     setTimeout(() => {
//       this.loadBooks();
//     }, 0);
//   }
// }


import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BookService } from '../../core/services/book.service';
import { BookForm } from '../book-form/book-form';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [
    CommonModule,
    BookForm
  ],
  templateUrl: './book-list.html',
  styleUrl: './book-list.css'
})
export class BookList implements OnInit {

  books: any[] = [];

  selectedBook: any = null;

  showForm = false;

  constructor(private bookService: BookService) { }

  ngOnInit(): void {
    this.loadBooks();
  }

  // LOAD GRID
  loadBooks() {

    this.bookService.getBooks().subscribe({
      next: (res: any) => {

        console.log("API RESPONSE =", res);

        this.books = res;
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  // OPEN ADD
  openAdd() {

    this.selectedBook = null;

    this.showForm = true;
  }

  // EDIT
  editBook(book: any) {

    this.selectedBook = book;

    this.showForm = true;
  }

  // DELETE
  deleteBook(id: number) {

    this.bookService.deleteBook(id).subscribe({

      next: () => {

        // 🔥 instant refresh
        this.loadBooks();
      }
    });
  }

  // CLOSE MODAL
  closeForm() {

    this.showForm = false;

    this.selectedBook = null;
  }
}