import { Component, OnInit } from '@angular/core';
import { BusquedaComponent } from '../busqueda/busqueda.component';
import { ResultadosComponent } from '../resultados/resultados.component';

@Component({
  imports: [BusquedaComponent, ResultadosComponent],
  selector: 'app-gifs-page',
  templateUrl: './gifs-page.component.html',
  styleUrls: ['./gifs-page.component.css'],
  standalone: true,
})
export class GifsPageComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  mensaje(): string {
    return 'HOLA!!!';
  }

  apareceMensaje() {
    setTimeout(() => {
      this.mensaje();
    }, 300);
  }

}
