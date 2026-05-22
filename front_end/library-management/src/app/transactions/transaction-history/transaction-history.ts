import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { TransactionService } from '../../core/services/ransaction.service';


@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './transaction-history.html'
})
export class Transactions implements OnInit {

  transactions: any[] = [];
  members: any[] = [];
  books: any[] = [];

  memberId: number | null = null;
  bookId: number | null = null;

  showModal = false;

  constructor(
    private service: TransactionService,
    private http: HttpClient
  ) { }

  ngOnInit(): void {
    this.loadTransactions();
    this.loadMembers();
    this.loadBooks();

    this.service.refresh$.subscribe(() => {
      this.loadTransactions();
    });
  }

  // ✅ FIX: LOAD ALL TRANSACTIONS
  loadTransactions() {
    this.service.getAll().subscribe((res: any[]) => {
      this.transactions = res;
    });
  }

  loadMembers() {
    this.http.get<any[]>('http://localhost:8080/api/members')
      .subscribe(res => this.members = res);
  }

  loadBooks() {
    this.http.get<any[]>('http://localhost:8080/api/books')
      .subscribe(res => this.books = res);
  }

  openModal() {
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.memberId = null;
    this.bookId = null;
  }

  issueBook() {
    if (!this.memberId || !this.bookId) return;

    this.service.issueBook({
      memberId: this.memberId,
      bookId: this.bookId
    }).subscribe(() => {
      this.service.triggerRefresh();
      this.closeModal();
    });
  }

  returnBook(id: number) {
    this.service.returnBook(id).subscribe(() => {
      this.service.triggerRefresh();
    });
  }
}