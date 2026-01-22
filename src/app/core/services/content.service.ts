import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';

/**
 * Content Management Service
 * 
 * This content management is simulated for demo purposes only.
 * In production, this would connect to a real CMS or backend API.
 * 
 * Content is stored in browser localStorage for demonstration.
 * DO NOT use this approach in production.
 */

export interface ContentData {
  about: {
    en: string;
    ar: string;
  };
  services: {
    en: string;
    ar: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class ContentService {
  private readonly CONTENT_KEY = 'demo_content'; // This is demo-only storage. Do not use in production.
  
  // Default content fallback
  private defaultContent: ContentData = {
    about: {
      en: 'Bagdja is a leading logistics and shipment tracking platform, providing reliable and efficient delivery services worldwide. We are committed to excellence in logistics solutions and customer satisfaction.',
      ar: 'باجدجا هي منصة رائدة في مجال الخدمات اللوجستية وتتبع الشحنات، توفر خدمات توصيل موثوقة وفعالة في جميع أنحاء العالم. نحن ملتزمون بالتميز في حلول الخدمات اللوجستية ورضا العملاء.'
    },
    services: {
      en: 'We offer comprehensive logistics services including shipment tracking, express delivery, international shipping, and warehousing solutions. Our services are designed to meet your business needs with efficiency and reliability.',
      ar: 'نوفر خدمات لوجستية شاملة تشمل تتبع الشحنات والتوصيل السريع والشحن الدولي وحلول التخزين. تم تصميم خدماتنا لتلبية احتياجات عملك بكفاءة وموثوقية.'
    }
  };

  private contentSubject: BehaviorSubject<ContentData>;
  public content$: Observable<ContentData>;

  constructor() {
    // Initialize with content from localStorage or default
    const storedContent = this.loadContent();
    this.contentSubject = new BehaviorSubject<ContentData>(storedContent);
    this.content$ = this.contentSubject.asObservable();
  }

  /**
   * Load content from localStorage
   * This is demo-only storage. Do not use in production.
   */
  private loadContent(): ContentData {
    try {
      const contentStr = localStorage.getItem(this.CONTENT_KEY);
      if (contentStr) {
        const parsed = JSON.parse(contentStr);
        // Merge with defaults to ensure all fields exist
        return {
          about: {
            en: parsed.about?.en || this.defaultContent.about.en,
            ar: parsed.about?.ar || this.defaultContent.about.ar
          },
          services: {
            en: parsed.services?.en || this.defaultContent.services.en,
            ar: parsed.services?.ar || this.defaultContent.services.ar
          }
        };
      }
    } catch (error) {
      console.error('Error loading content from localStorage:', error);
    }
    return this.defaultContent;
  }

  /**
   * Get current content
   */
  getContent(): ContentData {
    return this.contentSubject.value;
  }

  /**
   * Get content for a specific section and language
   */
  getContentBySection(section: 'about' | 'services', language: 'en' | 'ar'): string {
    const content = this.contentSubject.value;
    return content[section]?.[language] || this.defaultContent[section][language];
  }

  /**
   * Save content to localStorage
   * This is demo-only storage. Do not use in production.
   */
  saveContent(content: ContentData): Observable<{ success: boolean; message?: string }> {
    try {
      // Validate content structure
      if (!content.about || !content.services) {
        return of({
          success: false,
          message: 'Invalid content structure'
        });
      }

      // Save to localStorage
      localStorage.setItem(this.CONTENT_KEY, JSON.stringify(content));
      
      // Update subject
      this.contentSubject.next(content);
      
      return of({
        success: true,
        message: 'Content saved (demo mode)'
      });
    } catch (error) {
      console.error('Error saving content:', error);
      return of({
        success: false,
        message: 'Failed to save content. Please try again.'
      });
    }
  }

  /**
   * Reset content to defaults
   */
  resetToDefaults(): Observable<{ success: boolean }> {
    try {
      localStorage.removeItem(this.CONTENT_KEY);
      this.contentSubject.next(this.defaultContent);
      return of({ success: true });
    } catch (error) {
      console.error('Error resetting content:', error);
      return of({ success: false });
    }
  }

  /**
   * Get default content
   */
  getDefaultContent(): ContentData {
    return { ...this.defaultContent };
  }
}
