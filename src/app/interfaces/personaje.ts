export interface Personaje {
    id: number;
    name: string;
    ki: string;
    maxKi: string;
    race: string;
    gender: string;
    description: string;
    image: string;
    affiliation: string;
    originPlanet?: Planeta;
    transformations?: Transformacion[];
}

export interface Planeta {
    id: number;
    name: string;
    isDestroyed: boolean;
    description: string;
    image: string;
}

export interface Transformacion {
    id: number;
    name: string;
    image: string;
    ki: string;
}

export interface RespuestaAPI {
    items: Personaje[];

    meta: {
        totalItems: number;
        itemCount: number;
        itemsPerPage: number;
        totalPages: number;
        currentPage: number;
    };

    links: {
        first: string;
        previous: string;
        next: string;
        last: string;
    };
}