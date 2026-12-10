import{test,expect} from '@playwright/test';

test('Update user details using PUT request', async ({ request }) => {

    const response = await request.put('https://dummyjson.com/users/1', {
     
        data:
        {
           // firstName: 'Aishwarya',
            age:26
        }

    });
    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    console.log('PUT Response:', responseBody);

   // expect(responseBody.firstName).toBe('Aishwarya');
    expect(responseBody.age).toBe(26);
    

});