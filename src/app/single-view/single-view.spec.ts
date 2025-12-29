import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Apiservice } from '../apiservice';

@Component({
  selector: 'app-single-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './single-view.html',
  styleUrl: './single-view.css'
})
export class SingleView implements OnInit {

  singleProduct: any;

  constructor(
    private route: ActivatedRoute,
    private api: Apiservice
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.api.getSingleProduct(id).subscribe(data => {
        this.singleProduct = data;
      });
    }
  }
}
