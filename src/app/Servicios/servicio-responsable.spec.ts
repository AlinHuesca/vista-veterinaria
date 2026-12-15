import { TestBed } from '@angular/core/testing';
import { ServicioResponsable } from './servicio-responsable';

describe('ServicioResponsable', () => {
  let service: ServicioResponsable;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServicioResponsable);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
