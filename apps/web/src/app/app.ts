import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { AuthService } from './auth/auth.service';
import { faRotateRight } from './study/icons';
import { UpdateCheck } from './study/update-check';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, FaIconComponent],
  template: `
    @if (updates.available()) {
      <div class="bg-shu-600 text-white" role="status">
        <div class="mx-auto flex max-w-4xl items-center gap-3 px-4 py-2 text-sm">
          <span class="flex-1">Hay una versión nueva de Nihon Go.</span>
          <button type="button" class="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1 font-medium text-shu-600" (click)="updates.reload()">
            <fa-icon [icon]="reloadIcon" /> Recargar
          </button>
        </div>
      </div>
    }
    <header class="border-b border-stone-200 bg-white">
      <div class="mx-auto flex max-w-4xl items-center gap-2 px-4 py-3 sm:gap-3">
        <a routerLink="/" class="flex shrink-0 items-center gap-2 whitespace-nowrap text-lg font-bold">
          <span class="font-jp text-2xl text-shu-600">日本</span>
          <span class="hidden min-[400px]:inline">Nihon Go</span>
        </a>
        <nav class="ml-auto flex items-center gap-3 whitespace-nowrap text-sm">
          @if (auth.user(); as user) {
            <a routerLink="/kana" routerLinkActive="text-shu-600" class="font-medium text-stone-600 hover:text-shu-600">Kana</a>
            <a routerLink="/n5" routerLinkActive="text-shu-600" class="font-medium text-stone-600 hover:text-shu-600">JLPT N5</a>
            <a routerLink="/cuenta" class="font-medium text-stone-600 hover:text-shu-600 sm:hidden">Cuenta</a>
            <a routerLink="/cuenta" class="hidden text-stone-500 hover:text-shu-600 sm:inline">{{ user.name }}</a>
            <!-- En pantallas chicas "Salir" está en la página Cuenta -->
            <button type="button" (click)="logout()" class="hidden font-medium text-stone-600 hover:text-shu-600 sm:inline">
              Salir
            </button>
          } @else {
            <a routerLink="/entrar" class="font-medium text-stone-600 hover:text-shu-600">Entrar</a>
          }
        </nav>
      </div>
    </header>
    <main class="mx-auto max-w-4xl px-4 py-6">
      <router-outlet />
    </main>
    <footer class="mx-auto max-w-4xl px-4 pb-8 text-xs text-stone-400">
      Trazos de <a class="underline" href="https://kanjivg.tagaini.net/">KanjiVG</a> (CC BY-SA 3.0).
      Lecturas de <a class="underline" href="https://www.edrdg.org/wiki/index.php/KANJIDIC_Project">KANJIDIC2</a>
      (EDRDG, CC BY-SA 4.0). Iconos de <a class="underline" href="https://fontawesome.com/license/free">Font Awesome Free</a>.
    </footer>
  `,
})
export class App {
  protected readonly auth = inject(AuthService);
  protected readonly updates = inject(UpdateCheck);
  protected readonly reloadIcon = faRotateRight;
  private readonly router = inject(Router);

  constructor() {
    // Renueva la sesión al abrir la app y empieza a revisar si hay versión nueva.
    void this.auth.refresh();
    this.updates.start();
  }

  protected logout() {
    this.auth.logout();
    void this.router.navigate(['/entrar']);
  }
}
