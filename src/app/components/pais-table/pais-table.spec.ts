import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PaisTable } from './pais-table';

describe('PaisTable', () => {
  let component: PaisTable;
  let fixture: ComponentFixture<PaisTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaisTable],
    }).compileComponents();

    fixture = TestBed.createComponent(PaisTable);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
