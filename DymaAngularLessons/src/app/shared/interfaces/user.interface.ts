interface Hobby {
    name: string;
    level: 'debutant' | 'avance';
}

export interface User {
    _id: string;
    lastname: string;
    firstname: string;
    email: string;
    age: number | null;
    password: string;
    passwordconfirm: string;
    address: {
        city: string;
        zip: number | null;
    }
    hobbies: Hobby[];
}

export interface UserForm {
    lastname: string;
    firstname: string;
    email: string;
    age: number | null;
    password: string;
    passwordconfirm: string;
    address: {
        city: string;
        zip: number | null;
    }
    hobbies: Hobby[];
}