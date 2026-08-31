import { afterNextRender, Component, inject, input, signal } from "@angular/core";

import { UserForm, User } from "../../../../shared/interfaces";
import { disabled, form, FormField, hidden, min, required, readonly, email, pattern, validate, validateHttp, createMetadataKey, metadata, FormRoot, submit, applyEach } from "@angular/forms/signals";
import { JsonPipe } from "@angular/common";
import { UserService } from "../../../../shared/services/user.service";

@Component({
  selector: "app-form-component",
  imports: [JsonPipe, FormField, FormRoot],
  templateUrl: "./form-component.html",
  styleUrl: "./form-component.scss",
})
export class FormComponent {

  userModel = signal<UserForm>({
    lastname: '',
    firstname: '',
    email: '',
    age: null,
    password: '',
    passwordconfirm: '',
    address: {
      city: '',
      zip: null,
    },
    hobbies: [],
  })

  hidePasswordValue = signal(false);
  hidePassword() {
    this.hidePasswordValue.update((v) => !v);
    console.log(this.hidePasswordValue());
  }

  userId = input<string>('6a8ac218294d7c42672c09d3');

  userService = inject(UserService);

  // constructor() {
  //   afterNextRender(() => {
  //     this.loadUser();
  //   })
  // }

  async loadUser() {
    const { _id, ...user } = await this.userService.fetchUser(this.userId());
    this.userModel.set(user)
  }

  addHobby() {
    this.userForm.hobbies().value.update(hobbies => [...hobbies, { name: '', level: 'debutant' }]);
  }

  deleteHobby(index: number) {
    this.userForm
      .hobbies().value.update(hobbies => hobbies.filter((_, hobbyIndex) => hobbyIndex !== index));
  }


  AGE_HELPER = createMetadataKey<string>();

  // permet de configurer le formulaire
  userForm = form(this.userModel, (schemaPath) => {
    // on désactive le lastname
    disabled(schemaPath.lastname, {
      when: ({ value, valueOf }) => {
        const firstname = valueOf(schemaPath.firstname);
        // on active le lastname si le prénom a une valeur
        if (firstname?.length) {
          return false;
        }
        return true;
      }
    });
    // on désactive le mail pour l'édition (il reste visible)
    //readonly(schemaPath.email);
    // on cache le password (when obligatoire)

    hidden(schemaPath.password, { when: () => this.hidePasswordValue() });
    min(schemaPath.age, 18, { message: 'Attention ! \n Vous devez avoir au moins 18 ans' });
    //max
    // minLength
    // maxLength
    required(schemaPath.age, { message: 'Vous devez etre majeur' })
    // email doit etre valide
    email(schemaPath.email, { message: 'Votre email n\'est pas valide!' })
    // password doit contenir au moins 8 caracteres
    // pattern(schemaPath.password, /^[0-9]{8,}$/, { message: 'Votre password doit contenir au moins 8 chiffres' })

    metadata(schemaPath.age, this.AGE_HELPER, ({ value }) => {
      const age = value() ?? 0;
      if (age < 10) {
        return '';
      } else if (age < 18) {
        return 'Vous etes trop jeune';
      } else {
        return 'parfait';
      }
    });
    applyEach(schemaPath.hobbies, (schemaHobby) => {
      required(schemaHobby.name, { message: 'Vous devez entrer un hobby' })
    })

    // bloque le prénom PAUL
    validate(schemaPath.firstname, ({ value }) => {
      const v = value();
      if (v === 'paul') {
        return {
          kind: 'paul',
          message: 'impossible de s\'appeller paul',
        };
      } else {
        return null;
      }
    })

    // verifier si le mot de passe est différent du mot de passe de confirmation
    validate(schemaPath.passwordconfirm, ({ value, valueOf }) => {
      const pwValue = valueOf(schemaPath.password);
      const pwConfirmValue = value();
      if (pwValue && pwConfirmValue && pwValue !== pwConfirmValue) {
        return {
          kind: 'password',
          message: 'mot de passe different !',
        };
      } else {
        return null;
      }
    })

    // validateHttp(schemaPath.email, {
    //   request: ({ value }) => (value() ? `https://yesno.wtf/api` : undefined),
    //   onSuccess: (response: any) => {
    //     console.log('response validateHttp ' + response);
    //     const result = response.answer;
    //     if (result === 'yes') {
    //       return null
    //     } else {
    //       return {
    //         kind: 'WrongMail',
    //         message: 'yesno n\'accepte pas cet email !',
    //       }
    //     }
    //   },
    //   onError: (error) => {
    //     console.log('error validateHttp ' + error);
    //     return {
    //       kind: 'offline',
    //       message: 'Vous etes offline',
    //     }
    //   },
    //   debounce: 3000,
    // })

  }, {
    submission: {
      action: async (userForm) => {
        const value = userForm().value();
        const response = await this.userService.createUser(value);
        console.log('response response: ', response);
        const body = await response.json();
        console.log('response body: ', body);
        return [{
          kind: 'ServerError',
          message: 'Il y a eu une erreur sur le serveur',
          fieldTree: userForm.email,
        },
        {
          kind: 'ServerError',
          message: 'Il y a eu une erreur sur le serveur',
          fieldTree: userForm.age,
        }]
      },
      onInvalid() {
        console.log('onInvalid');
      },
      ignoreValidators: 'none',
    },
  })


  submit() {
    // renvoie toutes les valeurs
    // console.log(this.userForm().value());

    // // renvoie si le champ a été touché
    // console.log("last name touch : ", this.userForm.lastname().touched());

    // // renvoie si le champ est valide
    // console.log("age valide : ", this.userForm.age().valid());

    // // renvoie les erreurs
    // console.log("age erreur : ", this.userForm.age().errors());

    submit(this.userForm, async (userForm) => {
      const value = userForm().value();
      const response = await this.userService.createUser(value);
      console.log('response response: ', response);
      const body = await response.json();
      console.log('response body: ', body);
      return [{
        kind: 'ServerError',
        message: 'Il y a eu une erreur sur le serveur',
        fieldTree: userForm.email,
      },
      {
        kind: 'ServerError',
        message: 'Il y a eu une erreur sur le serveur',
        fieldTree: userForm.age,
      }];
    });

  }
}
