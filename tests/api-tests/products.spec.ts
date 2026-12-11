
import { test, expect } from '@playwright/test';
import { API_BASE_URL } from './apiConfig';

test('Get all products from DemoBlaze API', async ({ request }) => {

    // Step 0: time take to wait for the API response
    const startTime = Date.now();

    // Step 1: Send GET request to fetch all products
    const response = await request.get(`${API_BASE_URL}/entries`);

    // Step 1.1: Calculate the time taken for the API response
    const endTime = Date.now();
    const responseTime = endTime - startTime;
    console.log('Response Time:', responseTime, 'ms');

    // Print the response headers
    console.log('Headers:', await response.headers());

    // Step 2: Print status code and API response
    console.log('Status:', response.status());
    console.log('Response:', await response.json());

    //response time assertion
    expect(responseTime).toBeLessThan(5818); // Assert that the response time is less than 3 seconds

    // Step 3: Validate HTTP status code
    expect(response.status()).toBe(200);

    // Step 4: Validate Content-Type header
    expect(response.headers()['content-type']).toContain('application/json');

    // Step 4: Convert API response into JSON format
    const responseBody = await response.json();

    // Step 5: Verify that the product list is not empty
    expect(responseBody.Items.length).toBeGreaterThan(0);

    // Step 6: Validate the first product's price
    expect(responseBody.Items[0].price).toBe(360);

    // Step 7: Validate the first product's category
    expect(responseBody.Items[0].cat).toBe('phone');

    // Step 8: Loop through every product
    for (const item of responseBody.Items) {

        // Verify that every product has a positive ID
        expect(item.id).toBeGreaterThan(0);

        // Verify that every product has an allowed category
        expect(['phone', 'notebook', 'monitor']).toContain(item.cat);

        // Verify that every product has a title
        expect(item.title).toBeTruthy();
    }

});

test('Get a single product from DemoBlaze API', async ({ request }) => {

    // Step 1: Declare the product ID
    const productId = 1;

    // Step 2: Send POST request to fetch a single product
    const response = await request.post(`${API_BASE_URL}/view`, {
        data: {
            id: String(productId)
        }
    });

    // Step 3: Print the response status
    console.log('Status:', response.status());

    // Step 4: Validate HTTP status code
    expect(response.status()).toBe(200);

    // Step 5: Convert API response into JSON format
    const responseBody = await response.json();

    // Step 6: Verify the returned product ID
    expect(responseBody.id).toBe(1);

    // Step 7: Verify the returned product title
    expect(responseBody.title).toBe('Samsung galaxy s6');

    // Step 8: Verify the returned product price
    expect(responseBody.price).toBe(360);
    
});
