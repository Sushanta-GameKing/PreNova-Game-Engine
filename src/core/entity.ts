import { Vector2d } from "../math/vector2d.js";
import type { InputStateType } from "../input/types.js";
import type { Input } from "../input/input.js";
export abstract class entityBase{
    constructor(
        public position:Vector2d = Vector2d.zero(), 
        public velocity:Vector2d = Vector2d.zero(),
        public mass:number = 1
    ){}
    abstract update(deltaTime:number): void;
    abstract draw(ctx:CanvasRenderingContext2D): void;
    abstract collidesWith(other:entityBase): boolean;
    
    /**for one time registry of delegate inside events*/
    abstract registerInput(inputObj : Input): void; 

    /**for updating ever frame*/
    abstract updateInput(event : InputStateType ):void;
}