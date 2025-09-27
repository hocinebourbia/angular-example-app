export interface Product{
    id:String;
    name:String;
    price:Number;
    promotion:boolean 
}
export interface ProductPage{
    products:Array<Product>;
    currentPage:number;
    size:number;
    totalPage:number;
    kw:string
}