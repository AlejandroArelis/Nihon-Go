import { Component, input, model, signal } from '@angular/core';

/**
 * Campo de contraseña con botón para mostrarla (en el teléfono es fácil equivocarse al
 * escribir). Uso: <app-password-field label="Contraseña" [(value)]="password" />.
 */
@Component({
  selector: 'app-password-field',
  template: `
    <div class="text-sm font-medium">
      <div class="flex items-baseline justify-between gap-2">
        <label [for]="id">{{ label() }}</label>
        <ng-content />
      </div>
      <div class="relative mt-1">
        <input
          [id]="id"
          [name]="name()"
          [type]="visible() ? 'text' : 'password'"
          [value]="value()"
          (input)="value.set($any($event.target).value)"
          required
          [attr.minlength]="minlength()"
          [attr.aria-describedby]="hint() ? id + '-hint' : null"
          [autocomplete]="autocomplete()"
          autocapitalize="off"
          spellcheck="false"
          class="w-full rounded-lg border border-stone-300 py-2 pl-3 pr-20 font-normal"
        />
        <button
          type="button"
          class="absolute inset-y-0 right-0 min-w-16 px-3 text-xs font-medium text-stone-500 hover:text-shu-600"
          [attr.aria-pressed]="visible()"
          [attr.aria-label]="visible() ? 'Ocultar contraseña' : 'Ver contraseña'"
          (click)="visible.set(!visible())"
        >
          {{ visible() ? 'Ocultar' : 'Ver' }}
        </button>
      </div>
      @if (hint()) {
        <p [id]="id + '-hint'" class="mt-1 text-xs font-normal text-stone-500">{{ hint() }}</p>
      }
    </div>
  `,
})
export class PasswordField {
  readonly label = input.required<string>();
  readonly name = input('password');
  readonly autocomplete = input<'current-password' | 'new-password'>('current-password');
  readonly minlength = input<number | null>(null);
  readonly hint = input('');
  readonly value = model('');
  protected readonly visible = signal(false);
  protected readonly id = `pw-${++nextId}`;
}

let nextId = 0;
