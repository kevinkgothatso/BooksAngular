import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Books } from './books';

@Injectable({
  providedIn: 'root'
})
export class BooksService {

  url: any = "https://localhost:7230/api/book";

  constructor(private http: HttpClient) { }

  getAllBooks():Observable<Books[]>{
     return this.http.get<Books[]>(`${this.url}/getbook`);
  }

  postABoook(book:any): Observable<any>{
    console.log(book);
      return this.http.post<any>(`${this.url}/addbook`, book);
  }
}
