import { TestBed } from '@angular/core/testing';
import { ServicioPropietario } from './servicio-propietario';

describe('ServicioPropietario', () => {
  let service: ServicioPropietario;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServicioPropietario);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
