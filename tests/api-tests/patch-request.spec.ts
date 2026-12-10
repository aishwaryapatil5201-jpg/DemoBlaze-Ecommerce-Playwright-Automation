import{test,expect} from '@playwright/test';

test('Update user details using PATCH request', async ({ request }) => {

    const response = await request.patch('https://dummyjson.com/users/1', {
     
        data:
        {
            firstName: 'Aishwarya',
            age:26
        }

    });
    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    console.log('PATCH Response:', responseBody);

    expect(responseBody.firstName).toBe('Aishwarya');
    expect(responseBody.age).toBe(26);
    

});