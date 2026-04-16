import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TopProveedores } from './top-proveedores';

describe('TopProveedores', () => {
  let component: TopProveedores;
  let fixture: ComponentFixture<TopProveedores>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TopProveedores]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TopProveedores);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
