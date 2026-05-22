import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class MemberService {

    private api = 'http://localhost:8080/api/members';

    constructor(private http: HttpClient) { }

    // ✅ Get all members
    getMembers(): Observable<any[]> {
        return this.http.get<any[]>(this.api);
    }

    // ✅ Get member by ID
    getMemberById(id: number): Observable<any> {
        return this.http.get<any>(`${this.api}/${id}`);
    }

    // ✅ Add new member
    addMember(data: any): Observable<any> {
        return this.http.post<any>(this.api, data);
    }

    // ✅ Update member
    updateMember(id: number, data: any): Observable<any> {
        return this.http.put<any>(`${this.api}/${id}`, data);
    }

    // ✅ Deactivate member
    deactivateMember(id: number): Observable<any> {
        return this.http.put<any>(`${this.api}/${id}/deactivate`, {});
    }

}