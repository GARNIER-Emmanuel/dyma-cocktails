import { Service } from '@angular/core';
import { User, Userform } from '../interfaces';

export const API_USERS = '/api/users';

@Service()
export class Userservice {
    async createUser(userForm: Userform): Promise<User> {
        const response = await fetch(API_USERS, {
            method: 'POST',
            body: JSON.stringify(userForm),
            headers: {
                'Content-Type': 'application/json'
            }
        })
        const body = await response.json();
        if (!response.ok) {
            throw Error(body)
        }
        return body as User;
    }
}
