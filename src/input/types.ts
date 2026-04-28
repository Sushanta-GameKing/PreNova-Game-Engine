import { Vector2d } from "../math/vector2d.js";

export interface mouseState{
    position : Vector2d,
    startPosition: Vector2d,
    left : boolean,
    right : boolean,
    middle : boolean,
    draging : boolean,
    isClicked : () => boolean,
    isPressed : (button: "left" | "right" | "middle") => boolean,
    isAnyPressed: () => boolean,
    hasMoved:  () => boolean,
}

export type keyState = Record<string,boolean>;
export type eventState = Record<string,boolean>
export interface modifiersState {
    shift: boolean,
    ctrl: boolean,
    alt: boolean,
    meta: boolean,
}
export interface InputStateType{
    mouse : mouseState;
    key : {
        keys : keyState,
        modifiers: modifiersState,
        prevKeys : keyState,
        isPressed : (key: string)=> boolean;
        isJustPressed : (key: string)=> boolean;
        isJustReleased : (key: string)=> boolean;
        isAnyPressed : ()=> boolean;
    };
    events : eventState
}

export const InputState : InputStateType = {
    mouse : {
        position : Vector2d.zero(),
        startPosition : Vector2d.zero(),
        left : false,
        right : false,
        middle : false,
        draging : false,
        isClicked(): boolean {
            return this.left || this.right || this.middle;
        },

        isPressed(button: "left" | "right" | "middle"): boolean {
            return this[button];
        },

        isAnyPressed(): boolean {
            return this.left || this.right || this.middle;
        },

        hasMoved(): boolean {
            return !this.position.equals(this.startPosition);
        },
    },
    key : {
        keys : {},
        modifiers : {
            shift : false,
            ctrl : false,
            alt: false,
            meta: false,
        },
        prevKeys : {},

        isPressed(key: string): boolean {
            return !!this.keys[key];
        },

        isJustPressed(key: string): boolean {
            return !!this.keys[key] && !this.prevKeys[key];
        },

        isJustReleased(key: string): boolean {
            return !this.keys[key] && !!this.prevKeys[key];
        },

        isAnyPressed(): boolean {
            return Object.values(this.keys).some(v => v);
        },
    },
    
    events : {},
}