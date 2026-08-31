import { Component, inject, signal } from '@angular/core';
import { FormRoot, FormField, form, required, email } from "@angular/forms/signals";
import { Router } from '@angular/router';
import { SigninForm } from '../../shared/interfaces';
import { Authservice } from '../../shared/services/authservice';

@Component({
  imports: [FormRoot, FormField],
  selector: 'app-signin',
  styleUrl: './signin.scss',
  templateUrl: './signin.html',
})
export class Signin {

  private authService = inject(Authservice);
  private router = inject(Router);

  authModel = signal<SigninForm>({
    email: '',
    password: '',
  });

  authForm = form(this.authModel, (schemaPath) => {
    required(schemaPath.email, { message: "Email Obligatoire" });
    required(schemaPath.password, { message: "Mot de passe Obligatoire" });

    email(schemaPath.email, { message: "L'email n'est pas valide" });
  }, {
    submission: {
      action: async (field) => {
        const authFormValue = field().value();
        try {
          const user = await this.authService.signin(authFormValue);
          this.router.navigateByUrl('/');
          return;
        } catch (e: any) {
          console.log(e)
          return;
        }

      }
    }
  })
}
