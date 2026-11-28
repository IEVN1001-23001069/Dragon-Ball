
import {
    Component,
    OnInit,
    inject,
    signal,
    computed
} from '@angular/core';

import { FormsModule } from '@angular/forms';

import { DragonballService } from './services/dragonball.service';
import { Personaje } from './interfaces/personaje';

@Component({
    selector: 'app-root',
    imports: [FormsModule],
    templateUrl: './app.html',
    styleUrl: './app.css'
})
export class App implements OnInit {

    private dragonballService = inject(DragonballService);

    personajes = signal<Personaje[]>([]);
    cargando = signal(true);
    error = signal('');

    buscar = signal('');
    filtroRaza = signal('');
    filtroGenero = signal('');

    personajeSeleccionado = signal<Personaje | null>(null);
    cargandoDetalle = signal(false);
    errorDetalle = signal('');

    private consultaDetalle = 0;

    goku = computed(() =>
        this.personajes().find(p => p.name === 'Goku')
    );

    razas = computed(() =>
        [...new Set(
            this.personajes().map(p => p.race)
        )].filter(Boolean).sort()
    );

    generos = computed(() =>
        [...new Set(
            this.personajes().map(p => p.gender)
        )].filter(Boolean).sort()
    );

    personajesFiltrados = computed(() => {

        const nombre = this.buscar().toLowerCase().trim();
        const raza = this.filtroRaza();
        const genero = this.filtroGenero();

        return this.personajes().filter(personaje => {

            const coincideNombre =
                personaje.name.toLowerCase().includes(nombre);

            const coincideRaza =
                !raza || personaje.race === raza;

            const coincideGenero =
                !genero || personaje.gender === genero;

            return coincideNombre &&
                   coincideRaza &&
                   coincideGenero;
        });
    });

    ngOnInit(): void {
        this.obtenerPersonajes();
    }

    obtenerPersonajes(): void {

        this.cargando.set(true);
        this.error.set('');

        this.dragonballService.obtenerPersonajes().subscribe({

            next: respuesta => {

                this.personajes.set(respuesta.items);
                this.cargando.set(false);

                console.log('Respuesta de la API:', respuesta);
            },

            error: error => {

                console.error(error);

                this.error.set(
                    'No se pudieron cargar los personajes.'
                );

                this.cargando.set(false);
            }
        });
    }

    getPersonaje(nombre: string) {
        return this.personajesFiltrados().find(
            p => p.name.toLowerCase().includes(nombre.toLowerCase())
        );
    }

    limpiarFiltros(): void {

        this.buscar.set('');
        this.filtroRaza.set('');
        this.filtroGenero.set('');
    }

    verPersonaje(id: number, modal: HTMLDialogElement): void {

        const consultaActual = ++this.consultaDetalle;

        this.personajeSeleccionado.set(null);
        this.cargandoDetalle.set(true);
        this.errorDetalle.set('');

        if (!modal.open) {
            modal.showModal();
        }

        document.body.classList.add('modal-abierto');

        this.dragonballService.obtenerPersonaje(id).subscribe({

            next: personaje => {

                if (consultaActual !== this.consultaDetalle) {
                    return;
                }

                this.personajeSeleccionado.set(personaje);
                this.cargandoDetalle.set(false);

                console.log('Detalle del personaje:', personaje);
            },

            error: error => {

                if (consultaActual !== this.consultaDetalle) {
                    return;
                }

                console.error(error);

                this.errorDetalle.set(
                    'No se pudo cargar la información.'
                );

                this.cargandoDetalle.set(false);
            }
        });
    }

    cerrarModal(modal: HTMLDialogElement): void {
        modal.close();
    }

    alCerrarModal(): void {

        this.consultaDetalle++;

        document.body.classList.remove('modal-abierto');

        this.personajeSeleccionado.set(null);
        this.cargandoDetalle.set(false);
    }

    cerrarDesdeFondo(
        evento: MouseEvent,
        modal: HTMLDialogElement
    ): void {

        if (evento.target !== modal) {
            return;
        }

        const rect = modal.getBoundingClientRect();

        if (
            evento.clientX < rect.left ||
            evento.clientX > rect.right ||
            evento.clientY < rect.top ||
            evento.clientY > rect.bottom
        ) {
            modal.close();
        }
    }
}