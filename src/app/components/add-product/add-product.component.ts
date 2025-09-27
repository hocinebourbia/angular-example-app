import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ProductsService } from 'src/app/services/products.service';
import { stringify } from 'uuid';

@Component({
  selector: 'app-add-product',
  templateUrl: './add-product.component.html',
  styleUrls: ['./add-product.component.css']
})
export class AddProductComponent implements OnInit {
  saveFormGroup!:FormGroup;
  errorMessage!:string;
  constructor(private fb:FormBuilder,private prodService:ProductsService){

  }
  ngOnInit(): void {
     this.saveFormGroup = this.fb.group(
      {
        name:this.fb.control(""),
        price:this.fb.control(0),
        promotion:this.fb.control(false),
      }
     );
  }
  
  handleAddProduct(){
    let Product = this.saveFormGroup.value;
    this.prodService.addProduct(Product).subscribe({
      next:(data)=>{
        alert(JSON.stringify(data));
      },error:(err)=>{
        this.errorMessage=err;
      }
    });
  }

}
