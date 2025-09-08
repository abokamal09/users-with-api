import { Component, OnInit } from '@angular/core';
import { ProductsService } from '../../services/products.service';
import { Product } from '../../interface/products';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-products',
  imports: [RouterLink],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css',
})
export class ProductsComponent implements OnInit {
  constructor(private _productsS: ProductsService) {}

  products: Product[] = [];

  ngOnInit(): void {
    this._productsS
      .getAllProducts()
      .subscribe((data) => (this.products = data));
  }
}
