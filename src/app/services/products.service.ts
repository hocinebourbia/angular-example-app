import { Injectable } from '@angular/core';
import { Product, ProductPage } from '../model/product.model';
import { UUID } from 'angular2-uuid';
import { Observable,of, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  products:Array<Product>=[];

  constructor() {
    this.products=[
      {id:UUID.UUID(),name:"Computer",price:4500,promotion:false},
      {id:UUID.UUID(),name:"Printer",price:1400,promotion:true},
      {id:UUID.UUID(),name:"Smart phone",price:3600,promotion:false},
    ]
    for(let i=0;i<10;i++){
      this.products.push(
        {id:UUID.UUID(),name:"Computer",price:4500,promotion:false},
        {id:UUID.UUID(),name:"Printer",price:1400,promotion:true},
        {id:UUID.UUID(),name:"Smart phone",price:3600,promotion:false},
      );
    }
    
   }
   public allProduct():Observable<Product[]>{
      return of(this.products);
   }
   public getProduct(id:String):Observable<Product>{
    let product = this.products.find(p=>p.id==id);
    if(product){
      return of(product);
    }else{
      return throwError(()=>new Error("product not found"));
    }
      

   }
   public productsPage(kw:string,page:number,size:number):Observable<ProductPage>{
       
       let newProduct = this.products.filter(p=>p.name.includes(kw));
       let index=page * size;
       let totalpage = ~~(newProduct.length/size);
       if(newProduct.length%size!=0) 
       ++totalpage;
       let pageProduct = newProduct.splice(index,size);
       return of({products:pageProduct,currentPage:page,size:size,totalPage:totalpage,kw:kw});
   }
   public addProduct(p:Product):Observable<Product>{
        p.id=UUID.UUID();
        this.products.push(p);
        return of(p);

   }
   public updateProduct(product:Product):Observable<Product>{
    
    this.products=this.products.map(p=>product.id==p.id?product:p);
    return of(product);
}

}
