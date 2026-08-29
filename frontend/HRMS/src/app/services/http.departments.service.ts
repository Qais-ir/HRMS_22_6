import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';

@Service()
export class HttpDepartmentsService {

    private _http = inject(HttpClient); // new HttpClient
    private apiUrl = 'https://localhost:7012/api/Departments';

    getDepartmentsList(){
        return this._http.get(this.apiUrl + "/list");
    }
}
