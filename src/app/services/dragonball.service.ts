import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import {
    Personaje,
    RespuestaAPI
} from '../interfaces/personaje';

@Injectable({
    providedIn: 'root'
})
export class DragonballService {

    private http = inject(HttpClient);

    private API_URL =
        'https://dragonball-api.com/api/characters';

    obtenerPersonajes(): Observable<RespuestaAPI> {

        return this.http.get<RespuestaAPI>(
            `${this.API_URL}?page=1&limit=100`
        );

    }

    obtenerPersonaje(id: number): Observable<Personaje> {

        return this.http.get<Personaje>(
            `${this.API_URL}/${id}`
        );

    }
}