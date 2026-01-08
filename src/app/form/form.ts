import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { FormArray, FormArrayDirective, FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormValidator } from './form.validator';

@Component({
  selector: 'app-form',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class FormComponent {
  form : FormGroup;
  form2 : FormGroup;
  constructor(private fb: FormBuilder) {

    this.form2 = this.fb.group({
      emails: this.fb.array([this.fb.control('')])
    });

    this.form = this.fb.group({
      username: ['', [Validators.required, FormValidator, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
    });
  }
  get emailControls() {
    return (this.form2.get('emails') as FormArray).controls;
  }

  addEmail() {
    (this.form2.get('emails') as FormArray).push(this.fb.control('', [Validators.required, Validators.email]));
  }

  removeEmail(index: number) {
    (this.form2.get('emails') as FormArray).removeAt(index);
  }
  onSubmit() {
    console.log(this.form.controls['username']);
  }

  onSubmit2() {
    console.log(this.form2.get('0'));
  }

}
