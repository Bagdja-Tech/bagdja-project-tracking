import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { LanguageService } from '../../../core/services/language.service';
import { DirectionService } from '../../../core/services/direction.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule, TranslateModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  currentLanguage: string = 'en';

  constructor(
    private languageService: LanguageService,
    private directionService: DirectionService,
    private translate: TranslateService
  ) {}

  ngOnInit(): void {
    // Subscribe to language changes
    this.languageService.currentLanguage$.subscribe(lang => {
      this.currentLanguage = lang;
      this.translate.use(lang);
    });
  }

  /**
   * Switch language between English and Arabic
   */
  switchLanguage(): void {
    this.languageService.toggleLanguage();
  }

  /**
   * Check if current language is Arabic
   */
  isArabic(): boolean {
    return this.currentLanguage === 'ar';
  }
}
