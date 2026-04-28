import { entityBase } from "./entity.js";
import { Vector2d } from "../math/vector2d.js";
import { Board } from "./board.js";
import { Scene } from "../scene/scene.js";
import { SceneManager} from "../scene/sceneManager.js";
import { Input } from "../input/input.js";
import type { sceneConfig } from "../scene/sceneManager.js";

export interface gameConfig{
    gameBoard: Board,
    scenes: sceneConfig[]
}

export abstract class Game{
    readonly gameBoard : Board;
    public sceneManager : SceneManager = new SceneManager();

    protected gameInput: Input;
    protected running: boolean = false;
    protected paused: boolean = false;

    protected lastTime: number = 0;
    constructor(config:gameConfig){

        if(!config) throw new Error("Game crreated without config");
        else if(!config.gameBoard) throw new Error("Game Config doesnt contain a Game Board");
        else if(!config.scenes || config.scenes.length === 0) throw new Error("A entry scene must exist");

        this.gameBoard = config.gameBoard;

        config.scenes.forEach( s => {
            this.sceneManager.addScene(s.name,s.scene);
        });
        this.sceneManager.changeScene(config.scenes[0]!.name);

        this.gameInput = new Input(this.gameBoard.canvas);
    }

    abstract init(): void;

    start():void{
        if (this.running) return;
        this.running = true;

        this.init();

        this.lastTime = performance.now();
        requestAnimationFrame(this.nextFrame.bind(this));
    }
    protected nextFrame(timeStamp: number):void{
        const dt = (timeStamp - this.lastTime) / 1000;
        this.lastTime = timeStamp;

        this.gameInput.update();

        if (this.running && !this.paused){
            this.gameBoard.clear();
            this.sceneManager.update(dt,this.gameInput.inputState);
            this.sceneManager.render(this.gameBoard.ctx);
        }
        if (this.running){
            requestAnimationFrame(this.nextFrame.bind(this));
        }
    }

    //helper functions
    stop(): void {
        this.running = false;
    }
    togglePause(): void {
        this.paused = !this.paused;
    }
}