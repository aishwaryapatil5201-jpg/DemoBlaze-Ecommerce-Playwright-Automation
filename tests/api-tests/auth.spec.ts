
import { test, expect } from '@playwright/test';

// ======================================================
// PROJECT: API Authentication Testing using Playwright
// API: DummyJSON
// PURPOSE: Test Login, Bearer Token and Protected APIs
// ======================================================


// TEST CASE 1: Login with valid credentials and access protected API
test('Login API with valid credentials and verify user details', async ({ request }) => {

    // STEP 1: Send POST request to Login API with valid credentials
    const response = await request.post('https://dummyjson.com/auth/login', {
        data: {
            username: 'emilys',
            password: 'emilyspass'
        }
    });

    // STEP 2: Verify that login is successful (HTTP 200)
    expect(response.status()).toBe(200);

    // STEP 3: Convert login response into JSON format
    const responseBody = await response.json();

    // STEP 4: Extract access token from login response
    const token = responseBody.accessToken;

    // STEP 5: Verify that access token is generated successfully
    expect(token).toBeTruthy();

    console.log('Token received successfully');

    // STEP 6: Send GET request to protected API using Bearer Token
    const userResponse = await request.get('https://dummyjson.com/auth/me', {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    // STEP 7: Verify that protected API request is successful
    expect(userResponse.status()).toBe(200);

    // STEP 8: Convert user response into JSON format
    const userData = await userResponse.json();

    // STEP 9: Validate authenticated user details
    expect(userData.username).toBe('emilys');
    expect(userData.firstName).toBe('Emily');
    expect(userData.role).toBe('admin');

    console.log('User Details:', userData);

});


// TEST CASE 2: Verify protected API behavior without an access token
test('Access protected API without token', async ({ request }) => {

    // STEP 1: Send GET request without Authorization header
    const response = await request.get('https://dummyjson.com/auth/me');

    // STEP 2: Print response status
    console.log('Status:', response.status());

    // STEP 3: Verify that API rejects unauthenticated request
    expect(response.status()).toBe(401);

});


// TEST CASE 3: Verify protected API behavior with an invalid access token
test('Access protected API with invalid token', async ({ request }) => {

    // STEP 1: Send GET request with an invalid Bearer Token
    const response = await request.get('https://dummyjson.com/auth/me', {
        headers: {
            Authorization: 'Bearer invalid123'
        }
    });

    // STEP 2: Print response status
    console.log('Status:', response.status());

    // STEP 3: Verify that API rejects invalid authentication
    expect(response.status()).toBe(401);

});
