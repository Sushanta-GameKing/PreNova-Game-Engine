import { Delegate } from "./delegate.js";

export class Event{
    private delegates: Delegate[] = [];

    add(delegate: Delegate): void {
        this.delegates.push(delegate);
    }
    remove(delegate:Delegate): void {
        this.delegates = this.delegates.filter(del => del !== delegate);
    }

    invoke(...args:any[]): any {
        this.delegates.forEach(del => del.invoke(args));
    }
}