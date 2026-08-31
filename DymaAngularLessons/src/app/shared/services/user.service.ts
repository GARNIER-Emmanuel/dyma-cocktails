import { resource, Service } from "@angular/core";
import { UserForm, User } from "../interfaces";

@Service()
export class UserService {
    createUser(userForm: UserForm) {
        return fetch('https://restapi.fr/api/usersa', {
            method: 'POST',
            headers: {
                "Content-Type": 'application/json',
            },
            body: JSON.stringify(userForm),
        });
    }

    async fetchUser(id: string): Promise<User> {
        return await (await fetch(`https://restapi.fr/api/usersa/${id}`)).json();
    }


    //Pour les tests services lecon 14
    usersResource = resource({
        async loader() {
            return (await fetch('https://restapi.fr/api/users')).json();
        }
    })
}
