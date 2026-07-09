import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {

  private platformId = inject(PLATFORM_ID);

  readonly isDark = signal(false);

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      this.loadTheme();
    }
  }

  toggleTheme(): void {
    console.log('toggleTheme called');

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.isDark.update(value => !value);

    this.applyTheme();

  }

  private applyTheme(): void {

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const html = document.documentElement;

    if (this.isDark()) {

      html.classList.add('dark');
      localStorage.setItem('theme', 'dark');

    } else {

      html.classList.remove('dark');
      localStorage.setItem('theme', 'light');

    }

  }

  private loadTheme(): void {

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const savedTheme = localStorage.getItem('theme');

    if (savedTheme === 'dark') {
      this.isDark.set(true);
    }

    this.applyTheme();

  }

}
