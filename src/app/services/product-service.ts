import { Injectable, signal } from '@angular/core';
import { Product } from '../domain/product';
import { BehaviorSubject, delay, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService {

  private productList : Product[] = [
    new Product(1, "Product 1", 100),
    new Product(2, "Product 2", 200),
    new Product(3, "Product 3", 300),
    new Product(4, "Product 4", 400),
    new Product(5, "Product 5", 500),
    new Product(6, "Product 6", 600),
  ];
  private productsSignal = signal<Product[]>(this.productList);

  private observableProducts = new BehaviorSubject<Product[]>(this.productList);

  addProduct(product: Product) {
    this.productsSignal.update(products => [...products, product]);
  }

  getProducts() {
    return this.productsSignal();
  }

  deleteProduct(product: Product) {
    this.productsSignal.update(products => products.filter(p => p !== product));
  }

  updateProduct(product: Product) {
    this.productsSignal.update(products => products.map(p => p.getId() === product.getId() ? product : p));
  }

  getProductAsObservable() : Observable<Product[]> {
    return of(this.productsSignal());
  }



  updateProductAsObservable(product: Product) : Observable<Product[]> {
    this.observableProducts.next([...this.observableProducts.value, product]);
    return this.observableProducts;
  }

}
