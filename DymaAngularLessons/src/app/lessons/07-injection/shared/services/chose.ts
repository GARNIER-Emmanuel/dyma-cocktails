import { inject, Service, signal } from "@angular/core";
import { Logger } from "./logger";

@Service()
export class Chose {
    choses = signal<string[]>([]);
    logger = inject(Logger);

    add(text: string) {
        this.choses.update((choses) => [...choses, text]);
        this.logger.log(this.choses());
    }

    remove(index: number) {
        this.choses.update((choses) => choses.filter((c, i) => i !== index));
    }

}
