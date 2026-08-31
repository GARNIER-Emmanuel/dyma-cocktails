import { computed, inject, resource, Service } from '@angular/core';
import { SigninForm, User } from '../interfaces';
import { Router } from '@angular/router';

const API_AUTH = '/api/auth';

@Service()
export class Authservice {
    currentUserResource = resource({
        loader: () => this.fetchCurrentUser()
    })
    isLoggedin = computed(() => {
        const value = this.currentUserResource.value();
        if (value !== undefined) {
            return !!value;
        } else {
            return undefined;
        }
    });
    currentUser = computed(() => this.currentUserResource.value());
    readonly router = inject(Router);

    async signin(signinForm: SigninForm): Promise<User> {
        const response = await fetch(API_AUTH, {
            method: 'POST',
            body: JSON.stringify(signinForm),
            headers: {
                'Content-Type': 'application/json'
            }
        })
        const body = await response.json();
        if (!response.ok) {
            this.currentUserResource.reload();
            throw Error(body);
        }
        this.currentUserResource.reload();
        return body as User;
    }

    async fetchCurrentUser() {
        return (await fetch(`${API_AUTH}/current`)).json();
    }

    async logout() {
        await fetch(API_AUTH, {
            method: 'DELETE',
        });
        this.currentUserResource.reload();
        this.router.navigateByUrl('/');
    }
}
