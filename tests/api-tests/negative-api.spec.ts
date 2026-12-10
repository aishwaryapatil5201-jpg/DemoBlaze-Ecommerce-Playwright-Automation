import{test,expect} from '@playwright/test';
test('Negative api test using GET request', async ({ request}) => {
    const response = await request.get('https://dummyjson.com/users/99999');
    expect(response.status()).toBe(404);
    const responseBody = await response.json();
    console.log(responseBody);
    expect(responseBody.message).toBe("User with id '99999' not found");
})

test('Negative api testing using PoST request', async({request})=>{
    const response = await request.post('https://dummyjson.com/auth/login',{
        data:{
    username: 'emilys',
    password: 'wrongpassword'
}
    })
    const responseBody = await response.json();
    expect(response.status()).toBe(400);
    expect(responseBody.message).toBe("Invalid credentials");
});

test('Negative unauthorized api testing using GET request', async({request})=>{
    const response = await request.get('https://dummyjson.com/auth/me');
    const responseBody = await response.json();
    expect(response.status()).toBe(401);
    console.log(responseBody);
    expect(responseBody.message).toBe("Access Token is required");

})

test('Negative API testing using missing required fields in POST request', async({request})=>{
    const response = await request.post('https://dummyjson.com/auth/login',{
        data: {
    firstName: 'Aishwarya',
    age: 26
}
    })
    const responseBody = await response.json();
    expect(response.status()).toBe(400);
    console.log(responseBody);
    expect(responseBody.message).toBe("Username and password required");
});

test('Invalid input data in POST request', async({request})=>{
    const response = await request.post('https://dummyjson.com/users/add',{
        data:{
             firstName: 'Aishwarya',
             age: 26,
             email: 'invalid-email'
        }
    })
    const responseBody = await response.json()
    expect(response.status()).toBe(201);
    console.log(responseBody);
    expect(responseBody.message).toBe(undefined);
});
