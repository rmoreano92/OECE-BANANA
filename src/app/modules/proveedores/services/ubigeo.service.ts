import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from '@env/environment';
import { ApiResponse, UbigeoItem } from '../models/ubigeo.models';

@Injectable({ providedIn: 'root' })
export class UbigeoService {
  private http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/ubigeos`;

  getDepartamentos(): Observable<UbigeoItem[]> {
    return this.http
      .get<ApiResponse<UbigeoItem[]>>(`${this.base}/departamentos`)
      .pipe(map(r => r.data ?? []));
  }

  getProvincias(codDepartamento: string): Observable<UbigeoItem[]> {
    const params = new HttpParams().set('codDepartamento', codDepartamento);
    return this.http
      .get<ApiResponse<UbigeoItem[]>>(`${this.base}/provincias`, { params })
      .pipe(map(r => r.data ?? []));
  }

  getDistritos(codProvincia: string): Observable<UbigeoItem[]> {
    const params = new HttpParams().set('codProvincia', codProvincia);
    return this.http
      .get<ApiResponse<UbigeoItem[]>>(`${this.base}/distritos`, { params })
      .pipe(map(r => r.data ?? []));
  }
}
