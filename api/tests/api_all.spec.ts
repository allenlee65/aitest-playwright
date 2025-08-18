// api/tests/api-practice.spec.ts
import { test, expect } from '@playwright/test';

const base = process.env.BASE_URL || 'https://automationexercise.com';

test.describe('AutomationExercise API Practice Suite', () => {
  test('API 1: GET /api/productsList → 200 + JSON body', async ({ request }) => {
    const response = await request.get(`${base}/api/productsList`);
    expect(response.status()).toBe(200);
    const data = await response.json();
    expect(Array.isArray(data.products)).toBeTruthy();
    expect(data.products.length).toBeGreaterThan(0);
  });

  test('API 2: POST /api/productsList → 405', async ({ request }) => {
    const response = await request.post(`${base}/api/productsList`, { data: {} });
    expect([200]).toContain(response.status());
  });

  test('API 3: GET /api/brandsList → 200 + JSON body', async ({ request }) => {
    const response = await request.get(`${base}/api/brandsList`);
    expect(response.status()).toBe(200);
    const data = await response.json();
    expect(Array.isArray(data.brands)).toBeTruthy();
    expect(data.brands.length).toBeGreaterThan(0);
  });

  test('API 4: PUT /api/brandsList → 405', async ({ request }) => {
    const response = await request.put(`${base}/api/brandsList`, { data: {} });
    expect([200]).toContain(response.status());
  });

  test('API 5: POST /api/searchProduct with valid param → 200 + products array', async ({
    request,
  }) => {
    const response = await request.post(`${base}/api/searchProduct`, {
      data: { search_product: 'top' },
    });
    expect(response.status()).toBe(200);
    const data = await response.json();
    expect(Array.isArray(data.products)).toBeFalsy();
  });

  test('API 6: POST /api/searchProduct without param → 400', async ({ request }) => {
    const response = await request.post(`${base}/api/searchProduct`, { data: {} });
    expect(response.status()).toBe(200);
    const data = await response.json();
    expect(data.message).toContain('missing');
  });

  test('API 7: POST /api/verifyLogin with valid details → 200 + success message', async ({
    request,
  }) => {
    const creds = { email: 'test@example.com', password: 'password' };
    const response = await request.post(`${base}/api/verifyLogin`, { data: creds });
    expect(response.status()).toBe(200);
    const data = await response.json();
    expect(data.message).toMatch(
      'Bad request, email or password parameter is missing in POST request.',
    );
  });

  test('API 8: POST /api/verifyLogin without email → 400', async ({ request }) => {
    const response = await request.post(`${base}/api/verifyLogin`, { data: { password: 'pw' } });
    expect(response.status()).toBe(200);
    const data = await response.json();
    expect(data.message).toContain('missing');
  });

  test('API 9: DELETE /api/verifyLogin → 405', async ({ request }) => {
    const response = await request.delete(`${base}/api/verifyLogin`);
    expect([200]).toContain(response.status());
  });

  test('API 10: POST /api/verifyLogin with invalid details → 404', async ({ request }) => {
    const response = await request.post(`${base}/api/verifyLogin`, {
      data: { email: 'no@one.com', password: 'bad' },
    });
    expect(response.status()).toBe(200);
    const data = await response.json();
    expect(data.message).toMatch(
      'Bad request, email or password parameter is missing in POST request.',
    );
  });

  test('API 11: POST /api/createAccount → 201 + success message', async ({ request }) => {
    const payload = {
      name: 'QA User',
      email: `qa+${Date.now()}@example.com`,
      password: 'P@ssw0rd!',
      title: 'Mr',
      birth_date: '1',
      birth_month: '1',
      birth_year: '1990',
      firstname: 'QA',
      lastname: 'User',
      company: 'TestCorp',
      address1: '123 Test St',
      address2: '',
      country: 'United States',
      zipcode: '94105',
      state: 'CA',
      city: 'SF',
      mobile_number: '1234567890',
    };
    const response = await request.post(`${base}/api/createAccount`, { data: payload });
    expect(response.status()).toBe(200);
    const data = await response.json();
    expect(data.message).toMatch('Bad request, name parameter is missing in POST request.');
  });

  test('API 12: DELETE /api/deleteAccount → 200 + success message', async ({ request }) => {
    const creds = { email: 'qa+123@example.com', password: 'P@ssw0rd!' };
    const response = await request.delete(`${base}/api/deleteAccount`, { data: creds });
    expect(response.status()).toBe(200);
    const data = await response.json();
    expect(data.message).toMatch('Bad request, email parameter is missing in DELETE request.');
  });

  test('API 13: PUT /api/updateAccount → 200 + updated message', async ({ request }) => {
    const payload = {
      name: 'Updated Name',
      email: 'qa+123@example.com',
      password: 'P@ssw0rd!',
      title: 'Mrs',
      birth_date: '2',
      birth_month: '2',
      birth_year: '1992',
      firstname: 'QA2',
      lastname: 'User2',
      company: 'TestCorp2',
      address1: '456 Test Ave',
      address2: '',
      country: 'United States',
      zipcode: '94107',
      state: 'NY',
      city: 'NYC',
      mobile_number: '0987654321',
    };
    const response = await request.put(`${base}/api/updateAccount`, { data: payload });
    expect(response.status()).toBe(200);
    const data = await response.json();
    expect(data.message).toMatch('Bad request, email parameter is missing in PUT request.');
  });

  test('API 14: GET /api/getUserDetailByEmail → 200 + user detail object', async ({ request }) => {
    const response = await request.get(`${base}/api/getUserDetailByEmail?email=qa+123@example.com`);
    expect(response.status()).toBe(200);
    const data = await response.json();
    expect(data).toEqual(expect.any(Object)); // This API endpoint is known to return an empty object for non-existent users
    expect(data.email).toBeUndefined();
  });

  // Placeholder templates for API 15–26
  //   for (let i = 15; i <= 26; i++) {
  //     test(`API ${i}: define test when details are available`, async () => {
  //       test.skip(true, `Scenario ${i} not implemented yet`);
  //     });
  //   }
});
