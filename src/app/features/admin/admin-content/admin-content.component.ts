import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { ContentService, ContentData } from '../../../core/services/content.service';
import { LanguageService } from '../../../core/services/language.service';

@Component({
  selector: 'app-admin-content',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule],
  templateUrl: './admin-content.component.html',
  styleUrls: ['./admin-content.component.scss']
})
export class AdminContentComponent implements OnInit {
  content: ContentData = {
    about: { en: '', ar: '' },
    services: { en: '', ar: '' }
  };
  
  isLoading: boolean = false;
  successMessage: string | null = null;
  errorMessage: string | null = null;

  constructor(
    private contentService: ContentService,
    private languageService: LanguageService
  ) {}

  ngOnInit(): void {
    // Load existing content
    this.loadContent();
  }

  /**
   * Load content from service
   */
  loadContent(): void {
    this.content = this.contentService.getContent();
  }

  /**
   * Save content
   */
  saveContent(): void {
    this.isLoading = true;
    this.successMessage = null;
    this.errorMessage = null;

    this.contentService.saveContent(this.content).subscribe({
      next: (response) => {
        this.isLoading = false;
        if (response.success) {
          this.successMessage = response.message || 'Content saved successfully';
          // Clear success message after 3 seconds
          setTimeout(() => {
            this.successMessage = null;
          }, 3000);
        } else {
          this.errorMessage = response.message || 'Failed to save content';
        }
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = 'An error occurred while saving content. Please try again.';
        console.error('Error saving content:', err);
      }
    });
  }

  /**
   * Reset to default content
   */
  resetToDefaults(): void {
    if (confirm('Are you sure you want to reset all content to defaults? This action cannot be undone.')) {
      this.contentService.resetToDefaults().subscribe({
        next: (response) => {
          if (response.success) {
            this.loadContent();
            this.successMessage = 'Content reset to defaults';
            setTimeout(() => {
              this.successMessage = null;
            }, 3000);
          }
        }
      });
    }
  }
}
