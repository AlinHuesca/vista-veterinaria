import { TestBed } from '@angular/core/testing';
import { ServicioMascota } from './servicio-mascota';

describe('ServicioMascota', () => {
  let service: ServicioMascota;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServicioMascota);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
