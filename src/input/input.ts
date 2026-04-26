import { Vector2d } from "../math/vector2d.js";
import { Delegate } from "./delegate.js";
import { Event } from "./event.js";

interface mouseState{
    position : Vector2d,
    startPosition: Vector2d,
    press : boolean,
    hold : boolean,
    draging : boolean,
    release : boolean, 
}

export class Input{
    public readonly keys: Map<string,"click"|"hold"|"release"|null> = new Map();
    public readonly mouse: mouseState;

    public onMouseDown:Event = new Event();
    public onMouseUp:Event = new Event();
    public onClick:Event = new Event();
    public onDrag:Event = new Event();

    public onKeyPress: Event = new Event();
    public onKeyHold: Event = new Event();
    public onKeyRelease: Event = new Event();

    constructor (public canvas:HTMLCanvasElement){
        this.mouse = {
            position : Vector2d.zero(),
            startPosition: Vector2d.zero(),
            press : false,
            hold : false,
            draging : false,
            release : false, 
        }
        this.init();
    }

    private getMousePosition(e: MouseEvent){
        const rect = this.canvas.getBoundingClientRect();
        return new Vector2d(e.clientX - rect.left, e.clientY - rect.top);
    }

    private init(): void {
        this.canvas.addEventListener('mousedown', (e) => {
            this.mouse.press = true;
            this.mouse.release = false;
            this.mouse.position = this.getMousePosition(e);
            
            this.onMouseDown.invoke(this.mouse.position);
            this.mouse.startPosition = this.mouse.position;
        });

        window.addEventListener('mousemove', e =>{
            this.mouse.position = this.getMousePosition(e);
            if (this.mouse.press){
                this.mouse.draging = true;
                this.onDrag.invoke(
                    {
                        startPosition : this.mouse.startPosition,
                        finalPosition : this.mouse.position
                    }
                )
            }
        });

        window.addEventListener('mouseup', e => {
            if (!this.mouse.press) return;

            this.mouse.press = this.mouse.hold = this.mouse.draging = false;
            this.mouse.release = true;

            this.onMouseUp.invoke(this.mouse.position);
            this.onClick.invoke(this.mouse.position);
        });
        
        window.addEventListener('keydown', e => {
            const currentState = this.keys.get(e.code);

            if (!currentState) {
                this.keys.set(e.code, "click");

                this.onKeyPress.invoke(e.code); 
            } 
            else if (currentState === "click") {
                this.keys.set(e.code, "hold");
            }
            if (this.keys.get(e.code) === "hold") {
                this.onKeyHold.invoke(e.code);    
            }
        });

        window.addEventListener('keyup', e =>{
            this.keys.set(e.code, "release");
            
            // Invoke your release event
            this.onKeyRelease.invoke(e.code);
        });
    }
    public update(): void {
        for (const [code, state] of this.keys) {
            if (state === "release") {
                this.keys.set(code,null);
            }
            if (state === "click") {
                this.keys.set(code, "hold");
            }
        }
    }
}