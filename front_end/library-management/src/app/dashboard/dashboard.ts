import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { BookService } from '../core/services/book.service';
import { MemberService } from '../core/services/member.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  totalBooks = 0;
  totalMembers = 0;
  issuedBooks = 0;
  availableBooks = 0;

  constructor(
    private bookService: BookService,
    private memberService: MemberService,
    private cd: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard() {

    // 📚 BOOKS
    this.bookService.getBooks().subscribe({
      next: (books: any[]) => {

        this.totalBooks = books.length;

        this.availableBooks = books.reduce(
          (sum, b) => sum + (b.availableCopies || 0),
          0
        );

        this.issuedBooks = books.reduce(
          (sum, b) =>
            sum + ((b.totalCopies || 0) - (b.availableCopies || 0)),
          0
        );

        // ✅ force UI update
        this.cd.detectChanges();
      }
    });

    // 👥 MEMBERS
    this.memberService.getMembers().subscribe({
      next: (members: any[]) => {
        this.totalMembers = members.length;

        // ✅ force UI update
        this.cd.detectChanges();
      }
    });
  }
}