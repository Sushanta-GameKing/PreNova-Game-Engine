import { Vector2d } from "../math/vector2d.js";

export interface mouseState{
    position : Vector2d,
    startPosition: Vector2d,
    press : boolean,
    hold : boolean,
    draging : boolean,
    release : boolean, 
}