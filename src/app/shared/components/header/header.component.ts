import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { LanguageService } from '../../../core/services/language.service';
import { DirectionService } from '../../../core/services/direction.service';
import { AuthService, User } from '../../../core/services/auth.service';

interface LanguageOption {
  code: string;
  name: string;
  flag: string;
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule, TranslateModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit, OnDestroy {
  currentLanguage: string = 'en';
  isAuthenticated: boolean = false;
  currentUser: User | null = null;
  private authSubscription?: Subscription;
  isLanguageDropdownOpen: boolean = false;

  languages: LanguageOption[] = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'ar', name: 'العربية', flag: '🇸🇦' }
  ];

  constructor(
    private languageService: LanguageService,
    private directionService: DirectionService,
    private translate: TranslateService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    // Subscribe to language changes
    this.languageService.currentLanguage$.subscribe(lang => {
      this.currentLanguage = lang;
      this.translate.use(lang);
    });

    // Subscribe to authentication state
    this.authSubscription = this.authService.isAuthenticated$.subscribe(isAuth => {
      this.isAuthenticated = isAuth;
      this.currentUser = this.authService.getCurrentUser();
    });
  }

  ngOnDestroy(): void {
    if (this.authSubscription) {
      this.authSubscription.unsubscribe();
    }
  }

  /**
   * Get current language option
   */
  getCurrentLanguageOption(): LanguageOption {
    return this.languages.find(lang => lang.code === this.currentLanguage) || this.languages[0];
  }

  /**
   * Select language from dropdown
   */
  selectLanguage(languageCode: string): void {
    if (languageCode !== this.currentLanguage) {
      this.languageService.setLanguage(languageCode as 'en' | 'ar');
    }
    this.isLanguageDropdownOpen = false;
  }

  /**
   * Toggle language dropdown
   */
  toggleLanguageDropdown(): void {
    this.isLanguageDropdownOpen = !this.isLanguageDropdownOpen;
  }

  /**
   * Close language dropdown when clicking outside
   */
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (!target.closest('.language-switcher')) {
      this.isLanguageDropdownOpen = false;
    }
  }

  /**
   * Logout user
   */
  logout(): void {
    this.authService.logout();
  }
}
