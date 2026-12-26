import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GraficoGrupos } from './grafico-grupos';

describe('GraficoGrupos', () => {
  let component: GraficoGrupos;
  let fixture: ComponentFixture<GraficoGrupos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GraficoGrupos],
    }).compileComponents();

    fixture = TestBed.createComponent(GraficoGrupos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
