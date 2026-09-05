import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';

@Service()
export class HttpAuthService {
        private _http = inject(HttpClient); // new HttpClient
    private apiUrl = 'https://localhost:7012/api/Auth';

    login(loginObj: any){
        return this._http.post(this.apiUrl, loginObj);
    }
}
