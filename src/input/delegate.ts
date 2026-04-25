export class Delegate{
    constructor(
        public context: any,
        public func: (...args: any[]) => any
    ){}

    invoke(...args:any[]):any{
        return this.func.apply(this.context,args);
    }
}