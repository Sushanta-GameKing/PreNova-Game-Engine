import { Vector2d } from "../math/vector2d.js";

export interface mouseState{
    position : Vector2d,
    startPosition: Vector2d,
    left : boolean,
    right : boolean,
    middle : boolean,
    draging : boolean,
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
    key : keyState;
    modifiers: modifiersState,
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
    },
    key : {},
    modifiers : {
        shift : false,
        ctrl : false,
        alt: false,
        meta: false,
    },
    events : {},
}