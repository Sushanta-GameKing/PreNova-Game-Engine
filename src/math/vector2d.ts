export class Vector2d {
    constructor(public x : number, public y:number) { }
    //--------group:operations-------

    add(vector : Vector2d) {
        return new Vector2d(this.x + vector.x, this.y + vector.y);
    }
    subtract(vector : Vector2d) {
        return new Vector2d(this.x - vector.x, this.y - vector.y);
    }
    dot(vector:Vector2d){
        return this.x * vector.x + this.y * vector.y;
    }
    scale(scalar:number) {
        this.x *= scalar;
        this.y *= scalar;
        return this;
    }
    scaled(scalar:number){
        return new Vector2d(this.x*scalar,this.y*scalar);
    }
    //--------group: properties------------

    magnitude() {
        return Math.sqrt(this.x ** 2 + this.y ** 2);
    }
    angle() {
        return Math.atan2(this.y, this.x);
    }    
    
    //--------group: mutation------------

    //a unit vector in the same direction as this vector
    normalized() {
        const mag = this.magnitude();
        if (mag === 0) return new Vector2d(0, 0);
        return new Vector2d(this.x / mag, this.y / mag);
    }
    //make this vector a unit vector in the same direction
    normalize() {
        if (this.magnitude() === 0) return;
        const mag = this.magnitude();
        this.x /= mag;
        this.y /= mag;
    }
    setMagnitude(magnitude:number) {
        const currentMag = this.magnitude();
        if (currentMag === 0) return;
        const scale = magnitude / currentMag;
       this.scale(scale);
    }    
    rotate(angle:number) {
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        const newX = this.x * cos - this.y * sin;
        const newY = this.x * sin + this.y * cos;
        return new Vector2d(newX, newY);
    }
    //--group: utility methods-------

    //comparison of two vectors for equality
    equals(vector:Vector2d) {
        return this.x === vector.x && this.y === vector.y;
    }
    distanceTo(vector:Vector2d) {
        return Math.sqrt((vector.x - this.x) ** 2 + (vector.y - this.y) ** 2);
    }
    copy() {
        return new Vector2d(this.x, this.y);
    }
    //--------group: static methods-------
    
    static fromAngle(angle:number) {
        return new Vector2d(Math.cos(angle), Math.sin(angle));
    }
    //predefined unit vectors for common directions
    static left() {
        return new Vector2d(-1, 0);
    }
    static right() {
        return new Vector2d(1, 0);
    }
    static up() {
        return new Vector2d(0, -1);
    }
    static down() {
        return new Vector2d(0, 1);
    }
    static zero() {
        return new Vector2d(0, 0);
    }
}