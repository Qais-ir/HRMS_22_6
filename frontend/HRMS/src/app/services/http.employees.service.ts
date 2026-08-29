import { inject, Injectable, Service } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
// @Injectable({
//     providedIn : 'root'
// })

@Service()
export class HttpEmployeesService {

    // constructor(private _http : HttpClient){

    // }

    private _http = inject(HttpClient); // new HttpClient
    private apiUrl = 'https://localhost:7012/api/Employees';

    getByCriteria(){
        let params = new HttpParams();
        params = params.set("PositionId", "");
        params = params.set("Name", "");
        params = params.set("IsActive", "");

       return this._http.get(this.apiUrl , {params});
    }

    getManagers(empId? : number){
        let params = new HttpParams();
        params = params.set("empId", empId ?? "");

       return this._http.get( this.apiUrl + '/managers', {params});
    }
}
