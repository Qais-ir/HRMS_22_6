import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';

@Service()
export class HttpLookupsService {

    private _http = inject(HttpClient); // new HttpClient
    private apiUrl = 'https://localhost:7012/api/Lookups';

    getByMajorCode(majorCode: number){
        return this._http.get(this.apiUrl + `/by-majorcode/${majorCode}`)
    }
}
