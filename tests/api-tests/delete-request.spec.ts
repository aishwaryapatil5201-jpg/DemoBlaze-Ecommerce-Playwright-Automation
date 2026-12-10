import{test ,expect} from '@playwright/test';

test('Delete user using DELETE request', async ({ request}) => {

    const response = await request.delete('https://dummyjson.com/users/1');
    expect(response.status()).toBe(200);

    const requestBody = await response.json();

    expect(requestBody.id).toBe(1);
    expect(requestBody.isDeleted).toBe(true);
})