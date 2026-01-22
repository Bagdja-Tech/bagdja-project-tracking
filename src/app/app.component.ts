import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterModule } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { LanguageService } from './core/services/language.service';
import { DirectionService } from './core/services/direction.service';
import { HeaderComponent } from './shared/components/header/header.component';
import { FooterComponent } from './shared/components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterModule,
    TranslateModule,
    HeaderComponent,
    FooterComponent
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'Bagdja Tracking';

  constructor(
    private translate: TranslateService,
    private languageService: LanguageService,
    private directionService: DirectionService
  ) {
    // Configure default language
    this.translate.setDefaultLang('en');
    
    // Set initial language
    const savedLanguage = this.languageService.getCurrentLanguage();
    this.translate.use(savedLanguage);
  }

  ngOnInit(): void {
    // Subscribe to language changes
    this.languageService.currentLanguage$.subscribe(lang => {
      this.translate.use(lang);
    });
  }
}
