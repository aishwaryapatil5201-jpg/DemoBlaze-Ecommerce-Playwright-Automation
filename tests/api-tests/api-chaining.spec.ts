
import { test, expect } from '@playwright/test';

test('API Chaining - Login and Get User Details', async ({ request }) => {

    // Step 1: Login API - Generate Access Token
    const loginResponse = await request.post('https://dummyjson.com/auth/login', {
        data: {
            username: 'emilys',
            password: 'emilyspass'
        }
    });

    // Step 2: Validate Login Response
    expect(loginResponse.status()).toBe(200);

    // Step 3: Extract Access Token
    const loginResponseBody = await loginResponse.json();

    const token = loginResponseBody.accessToken;

    expect(token).toBeTruthy();

    console.log('Access Token:', token);


    // Step 4: Get User API using Access Token
    const userResponse = await request.get('https://dummyjson.com/auth/me', {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    // Step 5: Validate User API Response
    expect(userResponse.status()).toBe(200);

    // Step 6: Extract User Details
    const userResponseBody = await userResponse.json();

    const userId = userResponseBody.id;

    expect(userId).toBeTruthy();
    expect(userResponseBody.username).toBe('emilys');

    console.log('User ID:', userId);


// Step 10: Get User Cart API
const cartResponse = await request.get(
    `https://dummyjson.com/carts/user/${userId}`,
    {
        headers: {
            Authorization: `Bearer ${token}`
        }
    }
);

// Step 11: Validate Cart Response
expect(cartResponse.status()).toBe(200);

// Step 12: Extract Cart Details
const cartResponseBody = await cartResponse.json();

// Step 13: Validate Cart
expect(cartResponseBody.carts.length).toBeGreaterThan(0);

expect(cartResponseBody.carts[0].products.length).toBeGreaterThan(0);

console.log('Cart Details:', cartResponseBody);
});
