import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, ValidationErrors, Validators } from '@angular/forms';
import { ServiceService } from '../service.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-customerregister',
  templateUrl: './customerregister.component.html',
  styleUrls: ['./customerregister.component.scss'],
})
export class CustomerregisterComponent implements OnInit {
  ab=false;
  constructor(
    private fb: FormBuilder,
    private service: ServiceService,
    private router: Router
  ) {}

  RegistrationForm = this.fb.group(
    {
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      re_password: ['', [Validators.required]],
    },{ validators: this.passwordMatchValidator }
  )

  passwordMatchValidator(form: AbstractControl): ValidationErrors | null {
    const password = form.get('password')?.value;
    const confirmPassword = form.get('re_password')?.value;

    if (password && confirmPassword && password !== confirmPassword) {
      form.get('re_password')?.setErrors({ passwordMismatch: true });
      return { passwordMismatch: true };
    } else {
      if (form.get('re_password')?.hasError('passwordMismatch')) {
        form.get('re_password')?.setErrors(null);
      }
      return null;
    }
  }
showPassword: boolean = false;
showRePassword: boolean = false;

togglePasswordVisibility(field: string) {
  if (field === 'password') {
    this.showPassword = !this.showPassword;
  } else if (field === 're_password') {
    this.showRePassword = !this.showRePassword;
  }
}
  OnSubmit() {
     if(!this.RegistrationForm.valid){
      this.ab=true;
      return
     }else{
    console.log(this.RegistrationForm.value);
    const formData = this.RegistrationForm.value;
    this.service.setUserData(formData);
    this.router.navigate(['/customerview']);
     }
  }
  ngOnInit(): void {}
}
