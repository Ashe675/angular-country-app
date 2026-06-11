import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { RESTCountryResponse } from '../interfaces/rest-countries.interface';

const API_URL = '/api-countries/countries/v5';
const API_KEY = ""

@Injectable({
  providedIn: 'root',
})
export class CountryService {

  private http = inject(HttpClient);

  searchByCapital(query: string) {
    query = query.trim().toLocaleLowerCase();
    return this.http.get<RESTCountryResponse>(`${API_URL}/capitals/${query}`, {
      headers: {
        'Authorization': `Bearer ${API_KEY}`
      }
    });
  }


}
