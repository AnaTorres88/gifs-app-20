import { Component, inject, OnInit } from '@angular/core';
import { GifsService } from '../services/gifs.service';

@Component({
  standalone: true,
  selector: 'app-resultados',
  templateUrl: './resultados.component.html',
  styleUrls: ['./resultados.component.css'],
})
export class ResultadosComponent implements OnInit {

  private gifService = inject(GifsService);

  ngOnInit(): void {
  }
  get resultados() {
    return this.gifService.resultados;
  }
}
