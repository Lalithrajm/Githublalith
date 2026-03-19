import {test, expect} from '@playwright/test';

test('Post request', async ({request}) => {
    const response = await request.post('https://reqres.in/api/users', {
        data: {
            name: 'John Doe',
            ID  : 'Software Engineer'
        }
    });
    const data = response.json();
    const Token = data.token; 
    console.log(`Token: ${Token}`);
    
    // Get request 
    const getResponse = await request.get('https://reqres.in/api/users/2', {
        headers: {
            Authorization: `Bearer ${Token}`,
            'Content-Type': 'application/json'
        }
    });

    // Validate the response status code
    expect(getResponse.status()).toBe(200); 
}); 
