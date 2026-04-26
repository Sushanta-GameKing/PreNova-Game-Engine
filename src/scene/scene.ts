import type { SceneManager } from "./sceneManager.js";

export abstract class Scene{
    constructor(public machine:SceneManager | undefined){}
    abstract enter(): void;
    abstract exit(): void;
    abstract update(dt: number): void;
    abstract render(ctx: CanvasRenderingContext2D): void;
    setMachine(machine:SceneManager){
        this.machine = machine;
    }
}