import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PaisCard } from './pais-card';

describe('PaisCard', () => {
  let component: PaisCard;
  let fixture: ComponentFixture<PaisCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaisCard],
    }).compileComponents();

    fixture = TestBed.createComponent(PaisCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
