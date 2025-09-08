import { Component, OnInit } from '@angular/core';
import { ProductsService } from '../../services/products.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Product } from '../../interface/products';

@Component({
  selector: 'app-product-details',
  imports: [RouterLink],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css',
})
export class ProductDetailsComponent implements OnInit {
  constructor(
    private _productS: ProductsService,
    private route: ActivatedRoute
  ) {}

  product: Product | null = null;

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    this._productS
      .getProductById(id)
      .subscribe((data) => (this.product = data));
  }
}
