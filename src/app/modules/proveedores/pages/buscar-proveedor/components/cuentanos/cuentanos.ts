import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import {
  AfterViewInit,
  Component,
  ElementRef,
  inject,
  OnDestroy,
  signal,
  ViewChild,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { environment } from '@env/environment';

const OPCIONES_PROBLEMA = [
  'Faltan datos en mi información general como proveedor.',
  'Faltan datos en la información sobre mis contratos y órdenes.',
  'La información general como proveedor es incorrecta.',
  'La información de mis contratos u órdenes es incorrecta.',
  'Algo aquí no funciona.',
  'Sugerencias para mejorar el Buscador.',
  'Otros',
];

/** Site key de prueba de Google (solo para desarrollo) */
const RECAPTCHA_SITE_KEY = '6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI';

declare const grecaptcha: any;

@Component({
  selector: 'app-cuentanos',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatIconModule],
  templateUrl: './cuentanos.html',
  styleUrl: './cuentanos.scss',
})
export class Cuentanos implements AfterViewInit, OnDestroy {
  private fb = inject(FormBuilder);
  private http = inject(HttpClient);

  @ViewChild('recaptchaContainer') recaptchaContainer!: ElementRef<HTMLDivElement>;

  opciones = OPCIONES_PROBLEMA;
  abierto = signal(false);
  enviando = signal(false);
  enviado = signal(false);
  captchaToken = signal<string | null>(null);

  private widgetId: number | null = null;
  private scriptLoaded = false;

  form = this.fb.group({
    problema: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    observacion: ['', Validators.maxLength(500)],
  });

  get observacionLength(): number {
    return (this.form.get('observacion')?.value ?? '').length;
  }

  ngAfterViewInit(): void {
    this.cargarScriptRecaptcha();
  }

  ngOnDestroy(): void {
    this.removeScript();
  }

  toggle(): void {
    this.abierto.update(v => !v);
    if (this.abierto()) {
      setTimeout(() => this.renderRecaptcha(), 100);
    } else {
      this.resetear();
    }
  }

  cerrar(): void {
    this.abierto.set(false);
    this.resetear();
  }

  enviar(): void {
    if (this.form.invalid || !this.captchaToken()) {
      this.form.markAllAsTouched();
      return;
    }

    const { problema, email, observacion } = this.form.getRawValue();

    this.enviando.set(true);

    const body = {
      problema,
      email,
      observacion: observacion || null,
      recaptchaToken: this.captchaToken(),
    };

    this.http.post(`${environment.apiUrl}/contacto`, body).subscribe({
      next: () => {
        this.enviando.set(false);
        this.enviado.set(true);
        setTimeout(() => {
          this.cerrar();
          this.enviado.set(false);
        }, 2000);
      },
      error: (err) => {
        console.error('Error al enviar formulario de contacto', err);
        this.enviando.set(false);
      },
    });
  }

  private resetear(): void {
    this.form.reset({ problema: '', email: '', observacion: '' });
    this.captchaToken.set(null);
    this.enviado.set(false);
    if (this.widgetId !== null && typeof grecaptcha !== 'undefined') {
      grecaptcha.reset(this.widgetId);
    }
    this.widgetId = null;
  }

  private cargarScriptRecaptcha(): void {
    if (this.scriptLoaded || document.getElementById('recaptcha-script')) {
      return;
    }

    (window as any).onRecaptchaLoaded = () => {
      this.scriptLoaded = true;
      this.renderRecaptcha();
    };

    const script = document.createElement('script');
    script.id = 'recaptcha-script';
    script.src = 'https://www.google.com/recaptcha/api.js?onload=onRecaptchaLoaded&render=explicit&hl=es';
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);
  }

  private renderRecaptcha(): void {
    if (
      typeof grecaptcha === 'undefined' ||
      !grecaptcha.render ||
      !this.recaptchaContainer?.nativeElement ||
      this.widgetId !== null
    ) {
      return;
    }

    this.widgetId = grecaptcha.render(this.recaptchaContainer.nativeElement, {
      sitekey: RECAPTCHA_SITE_KEY,
      callback: (token: string) => this.captchaToken.set(token),
      'expired-callback': () => this.captchaToken.set(null),
    });
  }

  private removeScript(): void {
    const script = document.getElementById('recaptcha-script');
    if (script) script.remove();
    delete (window as any).onRecaptchaLoaded;
  }
}
