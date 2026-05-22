import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class BookService {

    private api =
        'http://localhost:8080/api/books';

    constructor(private http: HttpClient) { }

    getBooks() {
        return this.http.get<any[]>(this.api);
    }
    dashboardData() {
        return this.http.get(`${this.api}/dashboard`);
    }

    addBook(data: any) {
        return this.http.post(this.api, data);
    }

    updateBook(id: number, data: any) {
        return this.http.put(
            `${this.api}/${id}`,
            data
        );
    }

    deleteBook(id: number) {
        return this.http.delete(
            `${this.api}/${id}`
        );
    }
}