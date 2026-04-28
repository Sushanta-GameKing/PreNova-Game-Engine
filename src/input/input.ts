import { Vector2d } from "../math/vector2d.js";
import { Delegate } from "./delegate.js";
import { Event } from "./event.js";
import { InputState } from "./inputstate.js";

export class Input{
    public inputState = InputState;
    public onMouseDown:Event = new Event();
    public onMouseUp:Event = new Event();
    public onClick:Event = new Event();
    public onDrag:Event = new Event();

    public onKeyPress: Event = new Event();
    public onKeyHold: Event = new Event();
    public onKeyRelease: Event = new Event();

    constructor (public canvas:HTMLCanvasElement){
        this.init();
    }

    private getMousePosition(e: MouseEvent){
        const rect = this.canvas.getBoundingClientRect();
        return new Vector2d(e.clientX - rect.left, e.clientY - rect.top);
    }

    private init(): void {
        //to prevent from opeing the right click menue
        this.canvas.addEventListener('contextmenu', e => e.preventDefault())

        this.canvas.addEventListener('mousedown', (e) => {
            if (e.button === 0) this.inputState.mouse.left = true;
            if (e.button === 1) this.inputState.mouse.middle = true;
            if (e.button === 2) this.inputState.mouse.right = true;
            
            this.inputState.mouse.position = this.getMousePosition(e);
            
            this.onMouseDown.invoke(this.inputState.mouse);
            this.inputState.mouse.startPosition = this.inputState.mouse.position;
        });

        window.addEventListener('mousemove', (e) =>{
            const mouse = this.inputState.mouse;

            mouse.position = this.getMousePosition(e);
            mouse.startPosition = mouse.position.copy();

            if (this.inputState.mouse.isClicked()){
                this.inputState.mouse.draging = true;
                this.onDrag.invoke(
                    {
                        startPosition : this.inputState.mouse.startPosition,
                        finalPosition : this.inputState.mouse.position
                    }
                )
            }
        });

        window.addEventListener('mouseup', (e) => {
            const mouse = this.inputState.mouse
            mouse.position = this.getMousePosition(e);

            if (e.button === 0) mouse.left = false;
            if (e.button === 1) mouse.middle = false;
            if (e.button === 2) mouse.right = false;

            if (!mouse.draging){
                this.onClick.invoke(this.inputState.mouse);
            }
            if (!mouse.isAnyPressed()) {
                mouse.draging = false;
            }

            this.onMouseUp.invoke(this.inputState.mouse);
            
        });
        
        window.addEventListener('keydown', (e) => {
            if (["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.code)) {
                e.preventDefault();
            }
            this.inputState.key.keys[e.code] = true;

            if(!this.inputState.key.prevKeys[e.code]){
                this.onKeyPress.invoke(e.code);
            }
        });

        window.addEventListener('keyup', (e) =>{
            this.inputState.key.keys[e.code] = false;
            this.onKeyRelease.invoke(e.code);
        });
    }

    public update(): void {
        const key = this.inputState.key;
        const mouse = this.inputState.mouse;

        key.modifiers.shift = !!(key.keys['ShiftLeft'] || key.keys['ShiftRight']);
        key.modifiers.ctrl  = !!(key.keys['ControlLeft'] || key.keys['ControlRight']);
        key.modifiers.alt   = !!(key.keys['AltLeft'] || key.keys['AltRight']);
        key.modifiers.meta  = !!(key.keys['MetaLeft'] || key.keys['MetaRight']);

        for (const event in this.inputState.events) {
            this.inputState.events[event] = false;
        }

        key.prevKeys = { ...key.keys };
    }
}