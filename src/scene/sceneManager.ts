import { Scene } from "./scene.js";
import type { InputStateType } from "../input/types.js";
export interface sceneConfig{
    name : string,
    scene: Scene
}

class EmptyScene extends Scene{
    enter(): void { }
    exit(): void {}
    update(dt: number): void {}
    render(ctx: CanvasRenderingContext2D): void {}
}

export class SceneManager{
    scenes: Map<string,Scene> = new Map();
    currentScene: Scene;

    constructor(...args: sceneConfig[] ){
        args.forEach(s => {
            this.scenes.set(s.name,s.scene);
        })
        this.currentScene = args[0]?.scene ?? new EmptyScene(this);
    }

    changeScene(name: string): void {
        const newScene = this.scenes.get(name);

        if (!newScene) throw new Error(`scene with name ${name} does not exist.`);
        else if (this.currentScene === newScene) return;

        if (this.currentScene) this.currentScene.exit();
        this.currentScene = newScene;

        this.currentScene.enter();
    }
    
    addScene(name:string,scene:Scene){
        if (this.scenes.has(name)){
            throw new Error ("Two states can't have same name.");
        }
        else if ([...this.scenes.values()].includes(scene)){
            throw new Error ("Same scene can't have two names");
        }
        else{
            scene.setMachine(this);
            this.scenes.set(name,scene);
            if(!this.currentScene){
                this.currentScene = scene;
                this.currentScene.enter();
            }
        }
    }

    update(dt:number, inputState: InputStateType): void {
        if (this.currentScene) this.currentScene.update(dt, inputState);
    }

    render(ctx:CanvasRenderingContext2D): void {
        if (this.currentScene) this.currentScene.render(ctx);
    }
}