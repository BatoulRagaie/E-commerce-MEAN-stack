import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { CategoriesResponse, Product, ProductResponse, ProductsFilter, ProductsResponse } from '../models/product.model';
import { Observable } from 'rxjs';
import { PaginatedResult } from '../models/pagination.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  constructor(private _http: HttpClient) { }
  API = environment.apiURL + '/product';
  uploadsURL = environment.uploadsURL;

  getImageUrl(filename: string): string {

    return this.uploadsURL + filename;
  }
  addProduct(data: FormData): Observable<ProductResponse> {
    return this._http.post<ProductResponse>(this.API, data);
  }
  UpdateProduct(data: FormData,productRoute:string): Observable<ProductResponse> {
    return this._http.put<ProductResponse>(this.API+`/update/${productRoute}`, data);
  }
  activateProduct(productRoute:string): Observable<ProductResponse> {
    return this._http.get<ProductResponse>(this.API+`/activate/${productRoute}`);
  }
  deactivateProduct(productRoute:string): Observable<ProductResponse> {
    return this._http.get<ProductResponse>(this.API+`/deactivate/${productRoute}`);
  }
  pinProduct(productRoute:string): Observable<ProductResponse> {
    return this._http.get<ProductResponse>(this.API+`/pin/${productRoute}`);
  }
  unpinProduct(productRoute:string): Observable<ProductResponse> {
    return this._http.get<ProductResponse>(this.API+`/unpin/${productRoute}`);
  }
  softDeleteProduct(productRoute:string): Observable<ProductResponse> {
    return this._http.get<ProductResponse>(this.API+`/softdelete/${productRoute}`);
  }
  restoreProduct(productRoute:string): Observable<ProductResponse> {
    return this._http.get<ProductResponse>(this.API+`/restore/${productRoute}`);
  }
  getTargetAudience(): Observable<CategoriesResponse> {
    return this._http.get<CategoriesResponse>(this.API+`/targetAudience`);
  }
  getCategories(targetAudience:string): Observable<CategoriesResponse> {
    return this._http.get<CategoriesResponse>(this.API+`/${targetAudience}/categories`);
  }
  getSubcategories(targetAudience:string,category:string): Observable<CategoriesResponse> {
    return this._http.get<CategoriesResponse>(this.API+`/${targetAudience}/${category}/subcategories`);
  }
  getSubcategoryProducts(targetAudience:string,category:string,subcategory:string): Observable<PaginatedResult<Product>> {
    return this._http.get<PaginatedResult<Product>>(this.API+`/${targetAudience}/${category}/${subcategory}`);
  }
  getProducts(filter: ProductsFilter,sortby:string,order:string,page:string,limit:string): Observable<PaginatedResult<Product>> {
    const params = {
     ...Object.fromEntries(
      Object.entries(filter).filter(([_, v]) => v != null && v !== '')
    ),
      sortby,
      order,
      page,
      limit
  };

    return this._http.get<PaginatedResult<Product>>(this.API + '/admin', { params });
  }
  getProductDetails(productRoute:string): Observable<ProductResponse> {
    return this._http.get<ProductResponse>(this.API+`/admin/${productRoute}`);
  }
  getActiveProducts(filter: ProductsFilter,sortby:string,order:string,page:string,limit:string): Observable<PaginatedResult<Product>> {
    const params = {
     ...Object.fromEntries(
      Object.entries(filter).filter(([_, v]) => v != null && v !== '')
    ),
      sortby,
      order,
      page,
      limit
  };

  return this._http.get<PaginatedResult<Product>>(this.API, { params });
}
  getActiveProductDetails(productRoute:string): Observable<ProductResponse> {
    return this._http.get<ProductResponse>(this.API+`/${productRoute}`);
  }
  getPinnedProducts(): Observable<ProductsResponse>{
    return this._http.get<ProductsResponse>(this.API + '/pinnedProducts');
  }
  
  searchProducts(searchQuery:string): Observable<ProductsResponse>{
    return this._http.get<ProductsResponse>(this.API + `/search?search=${searchQuery}`);
  }

}
