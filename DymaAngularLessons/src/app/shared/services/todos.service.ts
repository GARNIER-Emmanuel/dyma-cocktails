import { Injectable, resource, signal } from "@angular/core";
import { TodoFormInterface, TodoInterface } from "../interfaces";
import { httpResource } from "@angular/common/http";

@Injectable({
    providedIn: 'root',
})
export class TodosService {
    BASE_URL = 'https://restapi.fr/api/atodos';

    // ==========================================
    // 1. ÉTAT / SÉLECTION
    // ==========================================
    // Stocke l'identifiant du todo actuellement sélectionné dans l'application
    selectedTodoId = signal<string | null>(null);


    // ==========================================
    // 2. RESSOURCES ACTIVES (utilisées par TodoContainer)
    // ==========================================

    // [ACTIF] Chargement de la liste complète des todos via fetch natif
    todosResource = resource({
        loader: async (): Promise<TodoInterface[]> => (await fetch(`${this.BASE_URL}?delay=2`)).json()
    });

    // [ACTIF] Chargement d'un todo unique sélectionné via fetch natif + abortSignal + previous
    selectedTodoResource = resource({
        params: () => ({ id: this.selectedTodoId() }),
        loader: async ({ params: { id }, abortSignal, previous }): Promise<TodoInterface | undefined> => {
            console.log({ previous });
            if (id) {
                return (await fetch(`${this.BASE_URL}/${id}`, { signal: abortSignal })).json();
            } else {
                return;
            }
        },
    });


    // ==========================================
    // 3. VARIANTES HTTPRESOURCE (Alternatives / Démonstrations du cours)
    // ==========================================

    // [NON UTILISÉ ACTUELLEMENT] Alternative pour charger la liste via l'API Angular httpResource
    todosResourceHTTP = httpResource<TodoInterface[]>(
        () => ({
            url: this.BASE_URL,
            method: 'GET',
            // body: '',
            params: {
                delay: 1,
            },
            // headers: {
            //     yala: 'true',
            // },
        }), {
        defaultValue: [],
        // equal: Définit la fonction de comparaison d'égalité (a = ancienne valeur, b = nouvelle valeur).
        // Si elle retourne true, Angular considère que rien n'a changé et n'émet pas de notification aux signaux dépendants.
        // equal(a, b) {
        //     console.log({ a, b })
        //     return true
        // },
        // parse: Fonction de transformation pour formater, valider ou modifier les données reçues avant de mettre à jour le Signal value().
        // parse: (value) => {
        //     console.log('parse', value)
        //     return value as TodoInterface[];
        // }
    });

    // [NON UTILISÉ ACTUELLEMENT] Alternative pour charger un todo sélectionné via l'API Angular httpResource
    selectedTodoResourceHTTP = httpResource(() => {
        const todoId = this.selectedTodoId();
        if (!todoId) return undefined;
        return `${this.BASE_URL}/${todoId}`
    });


    constructor() { };


    // ==========================================
    // 4. ACTIONS / MÉTHODES MÉTIER
    // ==========================================

    // Met à jour l'ID sélectionné, déclenchant automatiquement la ressource selectedTodoResource
    selectTodo(todoId: string) {
        this.selectedTodoId.set(todoId);
        console.log({ id: this.selectedTodoId() });
    }

    // Mise à jour d'un todo (PATCH) puis mise à jour optimiste du Signal local + rechargement de la sélection
    // Note: Différence entre PUT et PATCH : PUT remplace complètement la ressource, PATCH ne modifie qu'une partie.
    async updateTodo(todo: TodoInterface) {
        try {
            const { _id, ...restTodo } = todo;
            const response = await fetch(`${this.BASE_URL}/${_id}`, {
                method: 'PATCH',
                body: JSON.stringify(restTodo),
                headers: {
                    'content-type': 'application/json'
                },
            });
            const body = await response.json();
            if (response.ok) {
                console.log({ body });
                this.todosResource.update(todos =>
                    todos?.map((t) => (t._id === (body as TodoInterface)._id ? body : t))
                );
                this.selectedTodoResource.reload();
            } else {
                throw new Error('Oops');
            }
        }
        catch (e) {
            throw new Error('Oops')
        }
    }

    // Création d'un nouveau todo (POST) via l'API
    async addTodo(todo: TodoFormInterface) {
        try {
            const response = await fetch(this.BASE_URL, {
                method: 'POST',
                body: JSON.stringify(todo),
                headers: {
                    'content-type': 'application/json'
                },
            });
            const body = await response.json();
            if (response.ok) {
                this.todosResource.update(todos => todos ? [...todos, body] : [body]);
                console.log({ body });
            } else {
                throw new Error('Oops');
            }
        }
        catch (e) {
            throw new Error('Oops')
        }
    }

    async deleteTodo(todoId: string) {
        try {
            const response = await fetch(`${this.BASE_URL}/${todoId}`, {
                method: 'DELETE',
            });
            if (response.ok) {
                this.todosResource.update(todos =>
                    todos?.filter(({ _id }) => _id !== todoId)
                );
                if (this.selectedTodoId() === todoId) {
                    this.selectedTodoId.set(null);
                }
            } else {
                const body = await response.json();
                throw new Error('Oops');
            }
        }
        catch (e) {
            throw new Error('Oops')
        }
    }




}
