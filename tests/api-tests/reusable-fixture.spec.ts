
import { test, expect } from '../../fixtures/apiFixture';

test('Get users using reusable API fixture', async ({ request, apiBaseURL }) => {

    const response = await request.get(`${apiBaseURL}/users`);

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.users.length).toBeGreaterThan(0);

    console.log(responseBody.users[0]);
});


