import { Vector2d } from "../math/vector2d.js";
export abstract class entityBase{
    constructor(
        position:Vector2d = Vector2d.zero(), 
        velocity:Vector2d = Vector2d.zero(),
        mass:number = 1
    ){}
    abstract update(deltaTime:number): void;
    abstract draw(ctx:HTMLCanvasElement): void;
    abstract colidesWith(other:entityBase): Boolean;
}