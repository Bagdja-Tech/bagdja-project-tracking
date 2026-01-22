import { Injectable, Renderer2, RendererFactory2 } from '@angular/core';
import { Observable, BehaviorSubject } from 'rxjs';
import { LanguageService, Language } from './language.service';

export type Direction = 'ltr' | 'rtl';

@Injectable({
  providedIn: 'root'
})
export class DirectionService {
  private renderer: Renderer2;
  private currentDirectionSubject: BehaviorSubject<Direction>;
  public currentDirection$: Observable<Direction>;

  constructor(
    private rendererFactory: RendererFactory2,
    private languageService: LanguageService
  ) {
    this.renderer = this.rendererFactory.createRenderer(null, null);
    this.currentDirectionSubject = new BehaviorSubject<Direction>('ltr');
    this.currentDirection$ = this.currentDirectionSubject.asObservable();

    // Listen to language changes and update direction
    this.languageService.currentLanguage$.subscribe(language => {
      this.updateDirection(language);
    });

    // Initialize direction on service creation
    this.updateDirection(this.languageService.getCurrentLanguage());
  }

  /**
   * Update document direction based on language
   */
  private updateDirection(language: Language): void {
    const direction: Direction = language === 'ar' ? 'rtl' : 'ltr';
    this.setDirection(direction);
  }

  /**
   * Set document direction and apply to HTML element
   */
  private setDirection(direction: Direction): void {
    const htmlElement = document.documentElement;
    this.renderer.setAttribute(htmlElement, 'dir', direction);
    this.renderer.setAttribute(htmlElement, 'lang', direction === 'rtl' ? 'ar' : 'en');
    this.currentDirectionSubject.next(direction);
  }

  /**
   * Get current direction
   */
  getCurrentDirection(): Direction {
    return this.currentDirectionSubject.value;
  }

  /**
   * Check if current direction is RTL
   */
  isRTL(): boolean {
    return this.getCurrentDirection() === 'rtl';
  }
}
