import type { SceneManager } from "./sceneManager.js";
import { entityBase } from "../core/entity.js";
import type { InputStateType } from "../input/types.js";

export abstract class Scene{
    protected entities: entityBase[] = [];

    constructor(public machine:SceneManager | undefined){}
    abstract enter(): void;
    abstract exit(): void;
    update(dt: number , event : InputStateType): void {
        this.entities.forEach(e => {
            e.update(dt);
            e.updateInput(event);
        })
    }
    render(ctx: CanvasRenderingContext2D): void {
        this.entities.forEach( e => {
            e.draw(ctx);
        });
    }

    setMachine(machine:SceneManager){
        this.machine = machine;
    }
}