import { inject, Injectable, Service } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Employee } from '../interfaces/employee.interface';
// @Injectable({
//     providedIn : 'root'
// })

@Service()
export class HttpEmployeesService {

    // constructor(private _http : HttpClient){

    // }

    private _http = inject(HttpClient); // new HttpClient
    private apiUrl = 'https://localhost:7012/api/Employees';

    getByCriteria(searchObj : any){
  
        let params = new HttpParams();
        params = params.set("PositionId", searchObj.positionId ?? "");
        params = params.set("Name", searchObj.name ?? "");
        params = params.set("IsActive", searchObj.isActive ?? "");

       return this._http.get(this.apiUrl , {params});
    }

    getManagers(empId? : number){
        let params = new HttpParams();
        params = params.set("empId", empId ?? "");

       return this._http.get( this.apiUrl + '/managers', {params});
    }

    add(employee : Employee){
        return this._http.post(this.apiUrl, employee)
    }

    getById(id: number){
        return this._http.get(this.apiUrl + `/${id}`)
    }

    update(employee: Employee){
        return this._http.put(this.apiUrl + `/${employee.id}`, employee);
    }

    delete(id: number){
        return this._http.delete(this.apiUrl + `/${id}`);
    }
}
