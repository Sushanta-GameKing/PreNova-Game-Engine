export class Vector2d {
    constructor(public x : number, public y:number) { }
    //--------group:operations-------

    add(vector : Vector2d):Vector2d{
        return new Vector2d(this.x + vector.x, this.y + vector.y);
    }
    subtract(vector : Vector2d):Vector2d{
        return new Vector2d(this.x - vector.x, this.y - vector.y);
    }
    dot(vector:Vector2d):number{
        return this.x * vector.x + this.y * vector.y;
    }
    scale(scalar:number):Vector2d {
        this.x *= scalar;
        this.y *= scalar;
        return this;
    }
    scaled(scalar:number):Vector2d{
        return new Vector2d(this.x*scalar,this.y*scalar);
    }
    //--------group: properties------------

    magnitude():number{
        return Math.sqrt(this.x ** 2 + this.y ** 2);
    }
    angle(): number{
        return Math.atan2(this.y, this.x);
    }    
    
    //--------group: mutation------------

    //a unit vector in the same direction as this vector
    normalized():Vector2d{
        const mag = this.magnitude();
        if (mag === 0) return new Vector2d(0, 0);
        return new Vector2d(this.x / mag, this.y / mag);
    }
    //make this vector a unit vector in the same direction
    normalize():void{
        if (this.magnitude() === 0) return;
        const mag = this.magnitude();
        this.x /= mag;
        this.y /= mag;
    }
    setMagnitude(magnitude:number):void{
        const currentMag = this.magnitude();
        if (currentMag === 0) return;
        const scale = magnitude / currentMag;
       this.scale(scale);
    }    
    rotate(angle:number):Vector2d{
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        const newX = this.x * cos - this.y * sin;
        const newY = this.x * sin + this.y * cos;
        return new Vector2d(newX, newY);
    }
    //--group: utility methods-------

    //comparison of two vectors for equality
    equals(vector:Vector2d):boolean {
        return this.x === vector.x && this.y === vector.y;
    }
    distanceTo(vector:Vector2d):number {
        return Math.sqrt((vector.x - this.x) ** 2 + (vector.y - this.y) ** 2);
    }
    copy() {
        return new Vector2d(this.x, this.y);
    }
    //--------group: static methods-------
    
    static fromAngle(angle:number):Vector2d {
        return new Vector2d(Math.cos(angle), Math.sin(angle));
    }
    //predefined unit vectors for common directions
    static left():Vector2d {
        return new Vector2d(-1, 0);
    }
    static right():Vector2d {
        return new Vector2d(1, 0);
    }
    static up():Vector2d {
        return new Vector2d(0, -1);
    }
    static down():Vector2d {
        return new Vector2d(0, 1);
    }
    static zero():Vector2d {
        return new Vector2d(0, 0);
    }
}