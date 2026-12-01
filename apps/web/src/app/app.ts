import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { AuthService } from './auth/auth.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  template: `
    <header class="border-b border-stone-200 bg-white">
      <div class="mx-auto flex max-w-4xl items-center gap-2 px-4 py-3 sm:gap-3">
        <a routerLink="/" class="flex shrink-0 items-center gap-2 whitespace-nowrap text-lg font-bold">
          <span class="font-jp text-2xl text-shu-600">日本</span>
          <span class="hidden min-[400px]:inline">Nihon Go</span>
        </a>
        <nav class="ml-auto flex items-center gap-3 whitespace-nowrap text-sm">
          @if (auth.user(); as user) {
            <a routerLink="/repaso" class="font-medium text-stone-600 hover:text-shu-600">Repaso</a>
            <a routerLink="/refuerzo" class="font-medium text-stone-600 hover:text-shu-600">Refuerzo</a>
            <a routerLink="/kana" class="font-jp font-medium text-stone-600 hover:text-shu-600" aria-label="Kana">かな</a>
            <a routerLink="/cuenta" class="font-medium text-stone-600 hover:text-shu-600 sm:hidden">Cuenta</a>
            <a routerLink="/cuenta" class="hidden text-stone-500 hover:text-shu-600 sm:inline">{{ user.name }}</a>
            <!-- En pantallas chicas "Salir" está en la página Cuenta -->
            <button type="button" (click)="logout()" class="hidden font-medium text-stone-600 hover:text-shu-600 sm:inline">
              Salir
            </button>
          } @else {
            <a routerLink="/entrar" class="font-medium text-stone-600 hover:text-shu-600">Entrar</a>
          }
          <span class="hidden rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-600 sm:inline">JLPT N5</span>
        </nav>
      </div>
    </header>
    <main class="mx-auto max-w-4xl px-4 py-6">
      <router-outlet />
    </main>
    <footer class="mx-auto max-w-4xl px-4 pb-8 text-xs text-stone-400">
      Trazos de <a class="underline" href="https://kanjivg.tagaini.net/">KanjiVG</a> (CC BY-SA 3.0).
      Lecturas de <a class="underline" href="https://www.edrdg.org/wiki/index.php/KANJIDIC_Project">KANJIDIC2</a>
      (EDRDG, CC BY-SA 4.0).
    </footer>
  `,
})
export class App {
  protected readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  constructor() {
    // Renueva la sesión al abrir la app.
    void this.auth.refresh();
  }

  protected logout() {
    this.auth.logout();
    void this.router.navigate(['/entrar']);
  }
}
