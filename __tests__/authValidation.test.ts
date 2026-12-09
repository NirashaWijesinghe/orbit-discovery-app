import { loginSchema, registerSchema } from '../src/features/auth/authValidation';

describe('Auth Validation Schemas (Zod)', () => {
  describe('Login Validation', () => {
    it('should validate valid login credentials', () => {
      const validData = {
        username: 'emilys',
        password: 'emilyspass',
      };
      const result = loginSchema.safeParse(validData);
      expect(result.success).toBe(true);
    });

    it('should fail when username is shorter than 3 characters', () => {
      const invalidData = {
        username: 'ab',
        password: 'password123',
      };
      const result = loginSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe(
          'Username must be at least 3 characters'
        );
      }
    });

    it('should fail when password is shorter than 6 characters', () => {
      const invalidData = {
        username: 'emilys',
        password: '123',
      };
      const result = loginSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe(
          'Password must be at least 6 characters'
        );
      }
    });
  });

  describe('Register Validation', () => {
    const validRegisterData = {
      firstName: 'Emily',
      lastName: 'Johnson',
      email: 'emily@example.com',
      username: 'emilys',
      password: 'password123',
      confirmPassword: 'password123',
    };

    it('should pass with complete valid registration data', () => {
      const result = registerSchema.safeParse(validRegisterData);
      expect(result.success).toBe(true);
    });

    it('should fail when email format is invalid', () => {
      const invalidData = {
        ...validRegisterData,
        email: 'invalid-email-string',
      };
      const result = registerSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe(
          'Please enter a valid email address'
        );
      }
    });

    it('should fail when password and confirmPassword do not match', () => {
      const invalidData = {
        ...validRegisterData,
        password: 'password123',
        confirmPassword: 'differentPassword456',
      };
      const result = registerSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe('Passwords do not match');
      }
    });
  });
});
