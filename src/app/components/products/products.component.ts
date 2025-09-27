import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { Product } from 'src/app/model/product.model';
import { ProductsService } from 'src/app/services/products.service';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit{
  products:Array<Product>=[];
  errorMessage!:String;
  currentpage:number=0;
  size:number=5;
  totalpage:number=0;
  kw:string="";
  searchFormGroup!:FormGroup;

  constructor(private prodService:ProductsService, private fb:FormBuilder,private route:Router){
     
  }

  ngOnInit(): void {
    this.searchFormGroup= this.fb.group(
      {
        keyword:this.fb.control(""),
      });
    
     this.handleProductPage(this.kw,this.currentpage,this.size);
  }

  handleAllProduct(){
     this.prodService.allProduct().subscribe({
      next:(data)=>{
        this.products=data;
      },error:(err)=>{
         this.errorMessage=err;
      }
     });
  }
  handleProductPage(kw:string,page:number,size:number){
    this.prodService.productsPage(kw,page,size).subscribe({
     next:(data)=>{
       this.products=data.products;
       this.totalpage=data.totalPage;
       this.currentpage=data.currentPage;
       this.kw=data.kw;
     },error:(err)=>{
        this.errorMessage=err;
     }
    });
 }

  handleDeleteProduct(p:Product){
    let index =this.products.indexOf(p);
    this.products.splice(index,1);
  }
  handleSetProduct(id:String){
    this.products.map(p=>{
      if(p.id==id){
        p.promotion=!p.promotion;
      }
      return p;
    });
    
  }
  handelGoTo(i:number){
    this.handleProductPage(this.kw,i,this.size);
  }
  handleSearchProducts(){
    this.handleProductPage(this.searchFormGroup.value.keyword,0,this.size);
  }
  handleUpdateProduct(id:String){
      this.route.navigateByUrl("/admin/editProduct/"+id);
  }

}
