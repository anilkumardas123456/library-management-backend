import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MemberService } from '../../core/services/member.service';
import { MemberForm } from '../member-form/member-form';

@Component({
  selector: 'app-member-list',
  standalone: true,
  imports: [CommonModule, MemberForm],
  templateUrl: './member-list.html'
})
export class MemberList implements OnInit {

  members: any[] = [];
  selectedMember: any = null;
  showForm = false;

  constructor(private service: MemberService) { }

  ngOnInit() {
    this.loadMembers();
  }

  loadMembers() {
    this.service.getMembers().subscribe(res => {
      this.members = res;
    });
  }

  openAdd() {
    this.selectedMember = null;
    this.showForm = true;
  }

  edit(member: any) {
    this.selectedMember = member;
    this.showForm = true;
  }

  delete(id: number) {
    this.service.deactivateMember(id).subscribe(() => {
      this.loadMembers();
    });
  }

  closeForm() {
    this.showForm = false;
    this.loadMembers(); // ✅ refresh grid always
  }
}