import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MemberService } from '../../core/services/member.service';

@Component({
  selector: 'app-member-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './member-form.html'
})
export class MemberForm implements OnInit {

  @Input() member: any = null;
  @Output() close = new EventEmitter<void>();

  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private service: MemberService
  ) { }

  ngOnInit() {
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]]
    });

    if (this.member) {
      this.form.patchValue(this.member);
    }
  }

  save() {
    if (this.member) {
      this.service.updateMember(this.member.id, this.form.value)
        .subscribe(() => this.close.emit());
    } else {
      this.service.addMember(this.form.value)
        .subscribe(() => this.close.emit());
    }
  }

  closeModal() {
    this.close.emit();
  }
}