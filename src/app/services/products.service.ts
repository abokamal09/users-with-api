import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Product } from '../interface/products';

@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  constructor(private _http: HttpClient) {}

  url = 'https://68beab239c70953d96ed2186.mockapi.io/products';

  getAllProducts(): Observable<Product[]> {
    return this._http.get<Product[]>(this.url);
  }

  getProductById(id: string): Observable<Product> {
    return this._http.get<Product>(`${this.url}/${id}`);
  }
}
