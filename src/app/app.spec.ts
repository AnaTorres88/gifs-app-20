// Imports. Angular testing tools y componentes
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { App } from './app';
import { SidebarComponent } from './sidebar/sidebar.component';
import { GifsPageComponent } from './gifs/gifs-page/gifs-page.component'
// Importar ngMocks
import { MockComponents } from 'ng-mocks';

// Describe. Representa la test suite para AppComponent. Puede contener código adicional que usaremos para testear.
// Ej. Referencias a servicios, espías, mocks.
describe('App', () => {
  let component: App;
  let fixture: ComponentFixture<App>;
  // Before each: función global de Jasmine. Aquí se crea un modulo de tesing. Crea una versión de nuestra aplicación de angular para testear la funcionalidad del componente.
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        App,
        MockComponents( 
          SidebarComponent,
          GifsPageComponent
        )
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(App);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the app', () => {
    // Crea una instancia del componente.
    expect(component).toBeTruthy(); // Prueba que la instancia sea creada
  });

  it(`should have as title 'gifsApp'`, () => {
    // Tiene acceso al signal, que es ejecutado y lo compara con el título que tiene por default
    expect(component.title()).toEqual('Bienvenidos a la Gifs App');
  });

  it('should render title', () => {
    // Se parece al test anterior, pero está usando querySelector para encontrar el título h1 y tener acceso al texto dentro de él
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Bienvenidos a la Gifs App');
  });
});
