import { FormBuilder, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { EncabezadoPortal } from "../../components/encabezado-portal/encabezado-portal";
import { CommonModule } from "@angular/common";
import { OverlayModule } from "@angular/cdk/overlay";
import { ChangeDetectorRef, Component, inject, OnInit } from "@angular/core";
import { ApiStatusCode } from "../../../../../common/enums/global.enum";
import { ProveedorPorRuc } from "../../../../models/proveedorPorRuc.model";
import { ActivatedRoute, RouterModule } from "@angular/router";
import { formatCurrency } from "../../../../../common/utilities/utilities";
import { ProveedorService } from "../../../../services/proveedor.service";
import { ContratoPrivadoRnpComponent } from "../contrato-privado-rnp/contrato-privado-rnp.component";
import { ProcedimientoSeleccionComponent } from "../procedimiento-seleccion/procedimiento-seleccion.component";

type InfoItem = {
  label: string;
  value: string;
};

@Component({
  selector: 'app-detalle-proveedor',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    EncabezadoPortal,
    OverlayModule,
    ContratoPrivadoRnpComponent,
    ProcedimientoSeleccionComponent,
],
  templateUrl: './detalle-proveedor.component.html',
  styleUrls: ['./detalle-proveedor.component.scss'],
})
export class DetalleProveedorComponent implements OnInit {
  showAlert = true;
  proveedorId: string = '';

  readonly actionButtons = [
    {
      label: 'Ver Resumen',
      icon: 'bi-eye',
      primary: false
    },
    {
      label: 'Descargar FUP',
      icon: 'bi-download',
      primary: false
    },
    {
      label: 'Enviar',
      icon: 'bi-envelope',
      primary: false
    },
    {
      label: 'Imprimir constancia RNP',
      icon: 'bi-printer',
      primary: true
    }
  ];

  readonly vigencias: string[] = [
    'Bienes',
    'Servicios',
    'Consultor de obra',
  ];

  readonly sinVigencia: string[] = ['Ejecutor de Obra'];

  readonly infoItems: InfoItem[] = [
    { label: 'Teléfono', value: '01-2227208' },
    { label: 'Email', value: 'ejecutordeobra@gmail.com' },
    { label: 'CMC', value: 'S/ 450,000.00' },
    { label: 'CLC', value: 'S/ 450,000.00' },
  ];

  closeAlert(): void {
    this.showAlert = false;
  }

  showTraceabilityAlert = true;

  readonly traceabilitySources = [
    {
      code: 'JNE',
      name: 'Jurado Nacional de Elecciones',
      updatedAt: '10/11/2025 14:30',
      icon: 'bi-shield-check'
    },
    {
      code: 'CGR',
      name: 'Contraloría General de la República',
      updatedAt: '10/11/2025 14:25',
      icon: 'bi-bank2'
    },
    {
      code: 'PJ',
      name: 'Poder Judicial',
      updatedAt: '09/11/2025 18:00',
      icon: 'bi-file-earmark-text'
    }
  ];

  proveedor?: ProveedorPorRuc;
  formatCurrency = formatCurrency;
  especialidades: string[] = [];

  constructor(
    private proveedorService: ProveedorService,
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private cdr: ChangeDetectorRef,
  ) {
    this.route.paramMap.subscribe((params) => {
      debugger;
      this.proveedorId = params.get('id') ?? '';
    });
  }

  ngOnInit(): void {
    this.loadProveedor();
  }
  
  loadProveedor(): void {
    this.proveedorService.getProveedorPorUuid(this.proveedorId).subscribe({
      next: (response) => {
        this.proveedor = undefined;
        if (response.status.code === ApiStatusCode.Success) {
          this.proveedor = response.data;
          this.especialidades = (this.proveedor?.especialidades ?? '')
            .split('/')
            .map(item => item.trim())
            .filter(item => item.length > 0);
          console.log(this.proveedor);
        }
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('error', error);
        this.proveedor = undefined;
        this.cdr.detectChanges();
      }
    });
  }

  closeTraceabilityAlert(): void {
    this.showTraceabilityAlert = false;
  }

  scrollToTop(): void {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }

  get hasSello(): boolean {
    return !!this.proveedor?.sello;
  }
}