import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EliminarMascota } from './eliminar-mascota';

describe('EliminarMascota', () => {
  let component: EliminarMascota;
  let fixture: ComponentFixture<EliminarMascota>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EliminarMascota],
    }).compileComponents();

    fixture = TestBed.createComponent(EliminarMascota);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
