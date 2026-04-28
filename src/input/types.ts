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