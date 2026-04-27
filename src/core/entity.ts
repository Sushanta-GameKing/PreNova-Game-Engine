import { Vector2d } from "../math/vector2d.js";
export abstract class entityBase{
    constructor(
        public position:Vector2d = Vector2d.zero(), 
        public velocity:Vector2d = Vector2d.zero(),
        public mass:number = 1
    ){}
    abstract update(deltaTime:number): void;
    abstract draw(ctx:CanvasRenderingContext2D): void;
    abstract colidesWith(other:entityBase): Boolean;
}