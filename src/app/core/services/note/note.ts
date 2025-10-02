import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class Note {
  constructor(private httpClient:HttpClient){}

  addNote(data:object):Observable<any> {
    return this.httpClient.post(`${environment.baseUrl}/v1/notes` , data);
  }

  getNotes():Observable<any> {
    return this.httpClient.get(`${environment.baseUrl}/v1/notes/allNotes`);
  }

  getUserNotes():Observable<any> {
    return this.httpClient.get(`${environment.baseUrl}/v1/notes`);
  }

  updateNote(data:object , noteId:string):Observable<any> {
    return this.httpClient.put(`${environment.baseUrl}/v1/notes/${noteId}` , data);
  }

  deleteNote(noteId:string):Observable<any> {
    return this.httpClient.delete(`${environment.baseUrl}/v1/notes/${noteId}`);
  }
}
