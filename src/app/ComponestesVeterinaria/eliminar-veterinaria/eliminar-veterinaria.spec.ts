import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EliminarVeterinaria } from './eliminar-veterinaria';

describe('EliminarVeterinaria', () => {
  let component: EliminarVeterinaria;
  let fixture: ComponentFixture<EliminarVeterinaria>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EliminarVeterinaria],
    }).compileComponents();

    fixture = TestBed.createComponent(EliminarVeterinaria);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
