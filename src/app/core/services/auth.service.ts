import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, delay } from 'rxjs';
import { Router } from '@angular/router';

/**
 * Mock authentication service for prototype/demo purposes.
 * 
 * IMPORTANT: This is a PROTOTYPE implementation for RFP demonstration.
 * In production, this would connect to a real authentication backend.
 * 
 * This service simulates:
 * - User login/logout
 * - Authentication state management
 * - Token storage (mock token in localStorage)
 */
export interface User {
  id: string;
  email: string;
  name: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  fullName: string;
  email: string;
  password: string;
}

/**
 * Stored user data structure in localStorage
 * This is demo-only storage. Do not use in production.
 */
interface StoredUser {
  id: string;
  fullName: string;
  email: string;
  password: string; // Plain text for demo ONLY - NEVER do this in production
  createdAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly TOKEN_KEY = 'bagdja_auth_token';
  private readonly USER_KEY = 'bagdja_user';
  private readonly DEMO_USERS_KEY = 'demo_users'; // This is demo-only storage. Do not use in production.
  
  // Mock user data - in production, this would come from backend
  // These are pre-seeded demo users
  private mockUsers: { [email: string]: { password: string; user: User } } = {
    'user@bagdja.com': {
      password: 'password123',
      user: {
        id: '1',
        email: 'user@bagdja.com',
        name: 'John Doe'
      }
    },
    'admin@bagdja.com': {
      password: 'admin123',
      user: {
        id: '2',
        email: 'admin@bagdja.com',
        name: 'Admin User'
      }
    },
    'demo@bagdja.com': {
      password: 'demo123',
      user: {
        id: '3',
        email: 'demo@bagdja.com',
        name: 'Demo User'
      }
    }
  };

  private isAuthenticatedSubject: BehaviorSubject<boolean>;
  public isAuthenticated$: Observable<boolean>;
  
  private currentUserSubject: BehaviorSubject<User | null>;
  public currentUser$: Observable<User | null>;

  constructor(private router: Router) {
    // Initialize authentication state from localStorage
    const token = localStorage.getItem(this.TOKEN_KEY);
    const userStr = localStorage.getItem(this.USER_KEY);
    const user = userStr ? JSON.parse(userStr) : null;
    
    const isAuth = !!token && !!user;
    this.isAuthenticatedSubject = new BehaviorSubject<boolean>(isAuth);
    this.isAuthenticated$ = this.isAuthenticatedSubject.asObservable();
    
    this.currentUserSubject = new BehaviorSubject<User | null>(user);
    this.currentUser$ = this.currentUserSubject.asObservable();
  }

  /**
   * Register new user (demo mode - stores in localStorage)
   * This is demo-only storage. Do not use in production.
   * 
   * In production, this would send data to backend API.
   */
  register(registerData: RegisterData): Observable<{ success: boolean; message?: string }> {
    return new Observable(observer => {
      setTimeout(() => {
        try {
          // Get existing users from localStorage
          const existingUsers = this.getStoredUsers();
          const emailLower = registerData.email.toLowerCase();
          
          // Check if email already exists
          const emailExists = existingUsers.some(u => u.email.toLowerCase() === emailLower) ||
                             this.mockUsers[emailLower];
          
          if (emailExists) {
            observer.next({
              success: false,
              message: 'Email already registered'
            });
            observer.complete();
            return;
          }
          
          // Create new user
          const newUser: StoredUser = {
            id: `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            fullName: registerData.fullName,
            email: registerData.email,
            password: registerData.password, // Plain text for demo ONLY
            createdAt: new Date().toISOString()
          };
          
          // Add to existing users and save to localStorage
          existingUsers.push(newUser);
          localStorage.setItem(this.DEMO_USERS_KEY, JSON.stringify(existingUsers));
          
          observer.next({
            success: true,
            message: 'Registration successful (demo mode)'
          });
          observer.complete();
        } catch (error) {
          observer.next({
            success: false,
            message: 'Registration failed. Please try again.'
          });
          observer.complete();
        }
      }, 1000); // Simulate network delay
    });
  }

  /**
   * Get stored users from localStorage
   * This is demo-only storage. Do not use in production.
   */
  private getStoredUsers(): StoredUser[] {
    try {
      const usersStr = localStorage.getItem(this.DEMO_USERS_KEY);
      return usersStr ? JSON.parse(usersStr) : [];
    } catch {
      return [];
    }
  }

  /**
   * Mock authentication login
   * Reads from localStorage first, then falls back to mock users
   * 
   * This is demo-only storage. Do not use in production.
   */
  login(credentials: LoginCredentials): Observable<{ success: boolean; user?: User; message?: string }> {
    return new Observable(observer => {
      setTimeout(() => {
        const emailLower = credentials.email.toLowerCase();
        
        // First, check localStorage for registered users
        const storedUsers = this.getStoredUsers();
        const storedUser = storedUsers.find(u => u.email.toLowerCase() === emailLower);
        
        if (storedUser && storedUser.password === credentials.password) {
          // Found in localStorage - registered user
          const user: User = {
            id: storedUser.id,
            email: storedUser.email,
            name: storedUser.fullName
          };
          
          this.authenticateUser(user);
          observer.next({ success: true, user });
          observer.complete();
          return;
        }
        
        // Fallback to mock users
        const userData = this.mockUsers[emailLower];
        
        if (userData && userData.password === credentials.password) {
          // Valid credentials from mock users
          this.authenticateUser(userData.user);
          observer.next({ success: true, user: userData.user });
          observer.complete();
        } else {
          // Invalid credentials
          observer.next({ 
            success: false, 
            message: 'Invalid email or password' 
          });
          observer.complete();
        }
      }, 1000); // Simulate network delay
    });
  }

  /**
   * Authenticate user and set session
   */
  private authenticateUser(user: User): void {
    const mockToken = `demo_token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    // Store token and user
    localStorage.setItem(this.TOKEN_KEY, mockToken);
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
    
    // Update state
    this.isAuthenticatedSubject.next(true);
    this.currentUserSubject.next(user);
  }

  /**
   * Logout user
   */
  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    
    this.isAuthenticatedSubject.next(false);
    this.currentUserSubject.next(null);
    
    this.router.navigate(['/login']);
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    return this.isAuthenticatedSubject.value;
  }

  /**
   * Get current user
   */
  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  /**
   * Get mock token (for demonstration)
   */
  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }
}
