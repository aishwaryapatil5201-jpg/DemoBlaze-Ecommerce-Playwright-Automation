
import { test, expect } from '@playwright/test';
import Ajv from 'ajv';

// Step 1: Define JSON Schema
const userSchema = {
    type: 'object',
    required: ['id', 'firstName', 'email'],
    properties: {
        id: { type: 'number' },
        firstName: { type: 'string' },
        email: { type: 'string' }
    }
};

// Step 2: Create API test
test('Validate user API response using JSON Schema', async ({ request }) => {

    // Step 3: Create Ajv instance
    const ajv = new Ajv();

    // Step 4: Send GET request
    const response = await request.get('https://dummyjson.com/users/1');

    // Step 5: Validate status code
    expect(response.status()).toBe(200);

    // Step 6: Convert response into JSON
    const responseBody = await response.json();

    // Step 7: Compile JSON Schema
    const validate = ajv.compile(userSchema);

    // Step 8: Validate response against schema
    const isValid = validate(responseBody);

    // Step 9: Assert schema validation
    expect(isValid).toBe(true);

    // Step 10: Print validation errors if any
    if (!isValid) {
        console.log(validate.errors);
    }
});


const productSchema={
    type: 'object',
    required: ['id','title','price'],
    properties:{
        id:{type:'number'},
        title:{type:'string'},
        price:{type:'number'}
    }
}
test('Validate product API response using JSON Schema', async({request})=>{
    const ajv = new Ajv();
    const response = await request.get('https://dummyjson.com/products/1');
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    const validate = ajv.compile(productSchema);
    const isValid = validate(responseBody);
    expect(isValid).toBe(true);
})
