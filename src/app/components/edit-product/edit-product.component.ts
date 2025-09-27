import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Product } from 'src/app/model/product.model';
import { ProductsService } from 'src/app/services/products.service';

@Component({
  selector: 'app-edit-product',
  templateUrl: './edit-product.component.html',
  styleUrls: ['./edit-product.component.css']
})
export class EditProductComponent {
   
  saveFormGroup!:FormGroup;
  errorMessage!:string;
  productId!:String;
  product!:Product;
  
  constructor(private fb:FormBuilder,private prodService:ProductsService,private route:ActivatedRoute){
       this.productId = route.snapshot.params['id'];
  }
  ngOnInit(): void {
    this.prodService.getProduct(this.productId).subscribe({
      next:(data)=>{
        this.product=data;
      },error:(err)=>{
        this.errorMessage=err;
      }
    });

     this.saveFormGroup = this.fb.group(
      {
        name:this.fb.control(this.product.name),
        price:this.fb.control(this.product.price),
        promotion:this.fb.control(this.product.promotion),
      }
     );
  }
  
  handlUpdateProduct(){
    let product = this.saveFormGroup.value;
    product.id=this.productId;
    this.prodService.updateProduct(product).subscribe({
      next:(data)=>{
        alert(JSON.stringify(data));
      },error:(err)=>{
        this.errorMessage=err;
      }
    });
  }
}
