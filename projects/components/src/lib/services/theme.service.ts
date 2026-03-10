import { Injectable, Renderer2, RendererFactory2 } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private renderer: Renderer2;
  private isDark$ = new BehaviorSubject<boolean>(true);
  readonly isDarkMode$ = this.isDark$.asObservable();

  constructor(rendererFactory: RendererFactory2) {
    this.renderer = rendererFactory.createRenderer(null, null);
    this.applyTheme(true);
  }

  toggleTheme(): void {
    const newValue = !this.isDark$.value;
    this.isDark$.next(newValue);
    this.applyTheme(newValue);
  }

  private applyTheme(isDark: boolean): void {
    if (isDark) {
      this.renderer.addClass(document.body, 'spacex-dark-theme');
      this.renderer.removeClass(document.body, 'spacex-light-theme');
    } else {
      this.renderer.addClass(document.body, 'spacex-light-theme');
      this.renderer.removeClass(document.body, 'spacex-dark-theme');
    }
  }
}
