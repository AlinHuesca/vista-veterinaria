import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GuardarPropietario } from './guardar-propietario';

describe('GuardarPropietario', () => {
  let component: GuardarPropietario;
  let fixture: ComponentFixture<GuardarPropietario>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GuardarPropietario],
    }).compileComponents();

    fixture = TestBed.createComponent(GuardarPropietario);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
