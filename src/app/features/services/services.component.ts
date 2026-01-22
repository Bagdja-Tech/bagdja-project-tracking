import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { ContentService } from '../../core/services/content.service';
import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, RouterModule, TranslateModule],
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss']
})
export class ServicesComponent implements OnInit {
  content: string = '';
  isLoading: boolean = true;

  constructor(
    private contentService: ContentService,
    private languageService: LanguageService
  ) {}

  ngOnInit(): void {
    this.loadContent();
    
    // Subscribe to language changes
    this.languageService.currentLanguage$.subscribe(() => {
      this.loadContent();
    });
  }

  /**
   * Load content based on current language
   */
  loadContent(): void {
    const currentLang = this.languageService.getCurrentLanguage();
    this.content = this.contentService.getContentBySection('services', currentLang);
    this.isLoading = false;
  }

  /**
   * Check if current language is RTL
   */
  isRTL(): boolean {
    return this.languageService.getCurrentLanguage() === 'ar';
  }
}
