import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GraficoResultados } from './grafico-resultados';

describe('GraficoResultados', () => {
  let component: GraficoResultados;
  let fixture: ComponentFixture<GraficoResultados>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GraficoResultados],
    }).compileComponents();

    fixture = TestBed.createComponent(GraficoResultados);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
