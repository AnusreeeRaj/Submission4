import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Apiservice } from '../apiservice';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-single-view',
  imports: [CommonModule, RouterLink],
  templateUrl: './single-view.html',
  styleUrl: './single-view.css',
})
export class SingleView {

  //declare an array
  singleProduct: any; // any for 'any type of data'

  //create a constructor and initialize obj of apiservice
  constructor(private route: ActivatedRoute, private apiservice: Apiservice) { }

  ngOnInit() {
    //parameter mapping
    const productid = this.route.snapshot.paramMap.get('titleid');

    if (productid) {
      this.apiservice.getSingleProduct(productid).subscribe((data: any) => {
        this.singleProduct = data;
      });
    }
  }


}
