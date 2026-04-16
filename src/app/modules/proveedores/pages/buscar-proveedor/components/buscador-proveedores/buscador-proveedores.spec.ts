import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuscadorProveedores } from './buscador-proveedores';

describe('BuscadorProveedores', () => {
  let component: BuscadorProveedores;
  let fixture: ComponentFixture<BuscadorProveedores>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuscadorProveedores]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BuscadorProveedores);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
