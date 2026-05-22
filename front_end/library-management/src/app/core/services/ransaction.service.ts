import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Subject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TransactionService {

    private api = 'http://localhost:8080/api/transactions';

    private refreshSubject = new Subject<void>();
    refresh$ = this.refreshSubject.asObservable();

    constructor(private http: HttpClient) { }

    issueBook(data: any) {
        return this.http.post(`${this.api}/issue`, data);
    }

    returnBook(id: number) {
        return this.http.post(`${this.api}/return/${id}`, {});
    }

    // ✅ FIX: GET ALL TRANSACTIONS
    getAll() {
        return this.http.get<any[]>(this.api);
    }

    triggerRefresh() {
        this.refreshSubject.next();
    }
}