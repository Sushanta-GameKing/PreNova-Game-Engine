import { Vector2d } from "../math/vector2d.js";
interface boardConfig{
    height?: number;
    width?: number;
    bgColor?: string;
}
interface Bounds{
    left: number;
    right:number;
    top:number;
    bottom:number;
}
export class Board{
    public canvas!: HTMLCanvasElement;
    public ctx: CanvasRenderingContext2D;
    public height: number;
    public width: number;
    public bgColor: string;

    constructor(
        public canvasId: string = "gameBoard",
        public config: boardConfig = {}
    ){
        const element = document.getElementById(canvasId);
        
        if (!(element instanceof HTMLCanvasElement)) {
            throw new Error(`Element with id "${canvasId}" not found or is not a canvas.`);
        }

        this.canvas = element;
        this.ctx = this.canvas.getContext("2d")!;
        
        this.width = this.canvas.width = config.width ?? 500;
        this.height = this.canvas.height = config.height ?? 500;
        this.bgColor = config.bgColor ?? "#000000";        
    }
    getCenter(offsetX:number = 0, offsetY:number= 0): Vector2d{
        return new Vector2d(this.width/2 + offsetX, this.height/2 + offsetY);
    }
    clear(): void {
        this.ctx.fillStyle = this.bgColor;
        this.ctx.fillRect(0, 0, this.width, this.height);
    }
    getBounds():Bounds{
        return {
            left : 0,
            right : this.width,
            top : 0,
            bottom : this.height,
        }
    }
    isInBounds(x: number, y: number):boolean{
        const bounds = this.getBounds();
        return x >= bounds.left && x <= bounds.right && y >= bounds.top && y <= bounds.bottom;    
    }
    getRandomPosition(): Vector2d{
        const x = Math.random() * this.width;
        const y = Math.random() * this.height;
        return new Vector2d (x, y);
    }
}