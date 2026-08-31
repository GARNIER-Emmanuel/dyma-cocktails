export interface User {
    _id: string;
    username: string;
    email: string;
}

export interface Userform {
    username: string;
    email: string;
    password: string;
}

export interface SigninForm {
    email: string;
    password: string;
}
