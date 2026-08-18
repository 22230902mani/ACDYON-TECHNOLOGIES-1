import type { User, StoredUser, SignUpCredentials, SignInCredentials } from '../types/auth';

const USERS_STORAGE_KEY = 'stockflow_demo_users';
const SESSION_STORAGE_KEY = 'stockflow_demo_session';

/**
 * Helper to simulate network latency for authentic feel and testing loading spinners.
 */
const delay = (ms = 350) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Basic hashing simulator for frontend demo isolation.
 * Note: Real production applications require server-side bcrypt/argon2 hashing with secure HTTP-only cookies.
 */
function hashPassword(password: string): string {
  try {
    return btoa(encodeURIComponent(`sf_salt_${password}_v2`));
  } catch {
    return `sf_salt_${password}`;
  }
}

class AuthService {
  /**
   * Retrieves all registered demo users from localStorage.
   */
  private getUsers(): StoredUser[] {
    try {
      const stored = localStorage.getItem(USERS_STORAGE_KEY);
      if (!stored) {
        // Initialize with default demo account if empty
        const defaultUser: StoredUser = {
          id: 'demo-user-1',
          name: 'Manikanta Lukka',
          email: 'manikanta@stockflow.io',
          passwordHash: hashPassword('password123'),
          createdAt: new Date('2024-01-15T10:00:00Z').toISOString(),
          plan: 'Enterprise Pro',
          role: 'Inventory Director',
          avatarColor: 'from-indigo-600 to-violet-600'
        };
        localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify([defaultUser]));
        return [defaultUser];
      }
      return JSON.parse(stored) as StoredUser[];
    } catch (err) {
      console.error('Failed to parse stored users:', err);
      return [];
    }
  }

  /**
   * Saves users list to localStorage.
   */
  private saveUsers(users: StoredUser[]): void {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  }

  /**
   * Register a new user.
   */
  async signUp(credentials: SignUpCredentials): Promise<User> {
    await delay(450);

    const name = credentials.name?.trim();
    const email = credentials.email?.trim().toLowerCase();
    const password = credentials.password;

    if (!name) {
      throw new Error('Full name is required.');
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error('Please provide a valid email address.');
    }
    if (!password || password.length < 6) {
      throw new Error('Password must be at least 6 characters.');
    }
    if (credentials.confirmPassword !== undefined && credentials.confirmPassword !== password) {
      throw new Error('Passwords do not match.');
    }

    const users = this.getUsers();
    const existing = users.find((u) => u.email.toLowerCase() === email);
    if (existing) {
      throw new Error('An account with this email address already exists.');
    }

    const newUser: StoredUser = {
      id: `usr_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      name,
      email,
      passwordHash: hashPassword(password),
      createdAt: new Date().toISOString(),
      plan: credentials.plan || 'Growth Plan',
      role: 'Operations Lead'
    };

    users.push(newUser);
    this.saveUsers(users);

    // Return safe user object (without passwordHash)
    const { passwordHash: _, ...safeUser } = newUser;
    return safeUser;
  }

  /**
   * Sign in an existing user and create a local session.
   */
  async signIn(credentials: SignInCredentials): Promise<User> {
    await delay(400);

    const email = credentials.email?.trim().toLowerCase();
    const password = credentials.password;

    if (!email || !password) {
      throw new Error('Please enter both email and password.');
    }

    const users = this.getUsers();
    const user = users.find((u) => u.email.toLowerCase() === email);

    if (!user) {
      throw new Error('No account found with this email address.');
    }

    if (user.passwordHash !== hashPassword(password)) {
      throw new Error('Incorrect password. Please try again.');
    }

    const { passwordHash: _, ...safeUser } = user;
    this.setSession(safeUser);
    return safeUser;
  }

  /**
   * End current session.
   */
  async signOut(): Promise<void> {
    await delay(150);
    localStorage.removeItem(SESSION_STORAGE_KEY);
  }

  /**
   * Gets currently authenticated user from session.
   */
  getCurrentUser(): User | null {
    try {
      const storedSession = localStorage.getItem(SESSION_STORAGE_KEY);
      if (!storedSession) return null;
      const sessionUser = JSON.parse(storedSession) as User;

      // Verify that user still exists in database
      const users = this.getUsers();
      const current = users.find((u) => u.id === sessionUser.id);
      if (!current) {
        localStorage.removeItem(SESSION_STORAGE_KEY);
        return null;
      }

      const { passwordHash: _, ...safeUser } = current;
      return safeUser;
    } catch {
      return null;
    }
  }

  /**
   * Save session to storage.
   */
  private setSession(user: User): void {
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(user));
  }

  /**
   * Updates profile details for currently logged in user.
   */
  async updateProfile(updates: Partial<User>): Promise<User> {
    await delay(300);
    const currentUser = this.getCurrentUser();
    if (!currentUser) throw new Error('Not authenticated.');

    const users = this.getUsers();
    const userIndex = users.findIndex((u) => u.id === currentUser.id);
    if (userIndex === -1) throw new Error('User not found.');

    const updatedUser: StoredUser = {
      ...users[userIndex],
      ...updates,
      id: currentUser.id, // Immutable ID
      email: updates.email ? updates.email.trim().toLowerCase() : users[userIndex].email
    };

    users[userIndex] = updatedUser;
    this.saveUsers(users);

    const { passwordHash: _, ...safeUser } = updatedUser;
    this.setSession(safeUser);
    return safeUser;
  }
}

export const authService = new AuthService();
