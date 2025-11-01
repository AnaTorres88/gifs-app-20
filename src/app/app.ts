import { Component, signal } from '@angular/core';
import { SidebarComponent } from './sidebar/sidebar.component';
import { GifsPageComponent } from './gifs/gifs-page/gifs-page.component'

@Component({
  selector: 'app-root',
  imports: [SidebarComponent, GifsPageComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
  title = signal<string>('Bienvenidos a la Gifs App');
}
