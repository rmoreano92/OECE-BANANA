import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";

import { ProveedorPorRucDto } from "../../../proveedores/models/proveedorPorRuc.model";

@Injectable({
    providedIn: 'root'
})

export class ProveedorRestService {

    constructor(
        private http: HttpClient,
    ) {}

 
    getProveedorPorRuc(proveedorId: number): Observable<ProveedorPorRucDto>{
        let url = 'assets/data/proveedorPorRuc.json';

        if (proveedorId == 2) {
            url= 'assets/data/proveedorPorRuc2.json';
        }
       
        return this.http.get<ProveedorPorRucDto>(url);
    }
}