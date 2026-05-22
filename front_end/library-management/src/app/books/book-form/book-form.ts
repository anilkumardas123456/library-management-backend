// import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
// import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
// import { BookService } from '../../core/services/book.service';

// @Component({
//   selector: 'app-book-form',
//   standalone: true,
//   imports: [ReactiveFormsModule],
//   templateUrl: './book-form.html',
//   styleUrl: './book-form.css'
// })
// export class BookForm implements OnInit {

//   @Input() book: any = null;
//   @Output() close = new EventEmitter<void>();

//   bookForm: any;

//   constructor(
//     private fb: FormBuilder,
//     private bookService: BookService
//   ) { }

//   ngOnInit(): void {
//     this.bookForm = this.fb.group({
//       title: [''],
//       author: [''],
//       isbn: [''],
//       category: [''],
//       totalCopies: [0],
//       availableCopies: [0],
//       shelfLocation: ['']
//     });

//     if (this.book) {
//       this.bookForm.patchValue(this.book);
//     }
//   }

//   saveBook() {

//     if (this.book) {
//       this.bookService.updateBook(this.book.id, this.bookForm.value)
//         .subscribe({
//           next: () => {
//             this.close.emit();   // ✅ only after success
//           }
//         });

//     } else {
//       this.bookService.addBook(this.bookForm.value)
//         .subscribe({
//           next: () => {
//             this.close.emit();   // ✅ only after success
//           }
//         });
//     }
//   }

//   closeModal() {
//     this.close.emit();
//   }
// }

import {
  Component,
  EventEmitter,
  Input,
  Output,
  OnInit
} from '@angular/core';

import {
  FormBuilder,
  ReactiveFormsModule
} from '@angular/forms';

import { CommonModule } from '@angular/common';

import { BookService } from '../../core/services/book.service';

@Component({
  selector: 'app-book-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './book-form.html',
  styleUrl: './book-form.css'
})
export class BookForm implements OnInit {

  @Input() book: any = null;

  @Output() close = new EventEmitter<void>();

  // 🔥 IMPORTANT
  @Output() saved = new EventEmitter<void>();

  bookForm: any;

  constructor(
    private fb: FormBuilder,
    private bookService: BookService
  ) { }

  ngOnInit(): void {

    this.bookForm = this.fb.group({
      title: [''],
      author: [''],
      isbn: [''],
      category: [''],
      totalCopies: [0],
      availableCopies: [0],
      shelfLocation: ['']
    });

    // EDIT MODE
    if (this.book) {
      this.bookForm.patchValue(this.book);
    }
  }

  saveBook() {

    // UPDATE
    if (this.book) {

      this.bookService
        .updateBook(this.book.id, this.bookForm.value)
        .subscribe({
          next: () => {

            // 🔥 refresh grid
            this.saved.emit();

            // close popup
            this.close.emit();
          }
        });

    } else {

      // ADD
      this.bookService
        .addBook(this.bookForm.value)
        .subscribe({
          next: () => {

            // 🔥 refresh grid
            this.saved.emit();

            // close popup
            this.close.emit();
          }
        });
    }
  }

  closeModal() {
    this.close.emit();
  }
}