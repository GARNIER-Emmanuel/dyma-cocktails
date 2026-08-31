import { Component, inject, signal } from '@angular/core';
import { Userform } from '../../shared/interfaces';
import { email, form, FormField, FormRoot, required } from '@angular/forms/signals';
import { Userservice } from '../../shared/services/userservice';
import { Router } from '@angular/router';


@Component({
  imports: [FormRoot, FormField],
  selector: 'app-signup',
  styleUrl: './signup.scss',
  templateUrl: './signup.html',
})
export class Signup {
  private userService = inject(Userservice);
  private router = inject(Router);

  userModel = signal<Userform>({
    email: '',
    password: '',
    username: '',
  });

  userForm = form(this.userModel, (schemaPath) => {
    required(schemaPath.email, { message: "Email Obligatoire" });
    required(schemaPath.password, { message: "Mot de passe Obligatoire" });
    required(schemaPath.username, { message: "Username Obligatoire" });

    email(schemaPath.email, { message: "L'email n'est pas valide" });
  }, {
    submission: {
      action: async (field) => {
        const userFormValue = field().value();
        try {
          const user = await this.userService.createUser(userFormValue);
          this.router.navigateByUrl('/signin');
          return;
        } catch (e: any) {
          console.log(e)
          return;
        }
      }
    }
  })

}
