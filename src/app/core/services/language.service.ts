import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export type Language = 'en' | 'ar';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private currentLanguageSubject: BehaviorSubject<Language>;
  public currentLanguage$: Observable<Language>;

  constructor() {
    // Get language from localStorage or default to 'en'
    const savedLanguage = (localStorage.getItem('language') as Language) || 'en';
    this.currentLanguageSubject = new BehaviorSubject<Language>(savedLanguage);
    this.currentLanguage$ = this.currentLanguageSubject.asObservable();
  }

  /**
   * Get current language
   */
  getCurrentLanguage(): Language {
    return this.currentLanguageSubject.value;
  }

  /**
   * Set language and persist to localStorage
   */
  setLanguage(language: Language): void {
    localStorage.setItem('language', language);
    this.currentLanguageSubject.next(language);
  }

  /**
   * Toggle between English and Arabic
   */
  toggleLanguage(): void {
    const newLanguage = this.currentLanguageSubject.value === 'en' ? 'ar' : 'en';
    this.setLanguage(newLanguage);
  }
}
