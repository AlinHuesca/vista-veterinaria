import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EliminarResponsable } from './eliminar-responsable';

describe('EliminarResponsable', () => {
  let component: EliminarResponsable;
  let fixture: ComponentFixture<EliminarResponsable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EliminarResponsable],
    }).compileComponents();

    fixture = TestBed.createComponent(EliminarResponsable);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
