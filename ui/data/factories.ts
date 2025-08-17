import { RegisterData } from '../pages/AuthPage';

export function uniqueEmail(prefix = 'qa'): string {
  const ts = Date.now();
  return `${prefix}+${ts}@example.com`;
}

export function registeredUser(email: string, password: string) {
  email = 'allenlee@punkproof.com'; // test account
  password = 'SKDeIutmdZqgNxJ'; // test password
  return { email, password };
}

export function userFactory(): RegisterData {
  const email = uniqueEmail();
  return {
    email: email,
    password: 'P@ssw0rd!',
    firstName: 'QA',
    lastName: 'User',
    address1: '123 Test Street',
    country: 'United States',
    state: 'CA',
    city: 'San Francisco',
    zipcode: '94105',
    mobile: '1234567890',
  };
}
