import { ChangeDetectorRef, Component } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpAuthService } from '../../services/http.auth.service';
import { Router } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.component.css',
  templateUrl: './login.component.html',
})
export class LoginComponent {

  constructor(private _httpAuth : HttpAuthService,
    private _cdr: ChangeDetectorRef,
    private _router: Router
  ){

  }

  loginForm = new FormGroup({
    username: new FormControl(null, [Validators.required]),
    password: new FormControl(null, [Validators.required]),
  });

  errorMessage :string = "";
  showErrorMessage : boolean = false;

  login(){

    let loginObj = {
      Username : this.loginForm.value.username,
      Password : this.loginForm.value.password
    };

    this._httpAuth.login(loginObj).subscribe({
      next: (res:any)=>{
       localStorage.setItem("token", res.token);
       localStorage.setItem("role", res.role);
       this.showErrorMessage = false;
       this._cdr.detectChanges();
       this._router.navigate(['/'])
      },
      error: err => {
       // alert(err.error?.message ?? err.error ?? err.message ?? "Unexpected Http Error");
       this.errorMessage = err.error?.message ?? err.error ?? err.message ?? "Unexpected Http Error";
       this.showErrorMessage = true;
       this._cdr.detectChanges();
      }
    })
  }
}
