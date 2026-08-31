import { Service } from "@angular/core";

@Service()
export class Logger {

    log(text: any) {
        console.log('My LOGGER : ' + text)
    }
}
