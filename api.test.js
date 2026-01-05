const axios = require('axios');

describe('JSONPlaceholder API Practice', () => {
  test('GET /posts/2 should return the post with ID 2', async () => {
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts/2');
    expect(response.status).toBe(200); 
    expect(response.data.id).toBe(2);    
    expect(typeof response.data.title).toBe('string'); 
  });


  test('POST /comments should create a new comment and return it', async () => {
    const payload = {
      postId: 1,
      name: 'Learning QA',
      email: 'student@example.com',
      body: 'This is my first POST request test'
    };

    const response = await axios.post('https://jsonplaceholder.typicode.com/comments', payload);
    expect(response.status).toBe(201); 
    expect(response.data.email).toBe(payload.email); 
    expect(response.data).toHaveProperty('id'); 
  });

});
  test('GET /albums/1/photos/10 should return the post with ID 10', async () => {
    const response = await axios.get('https://jsonplaceholder.typicode.com/photos/10');
    expect(response.status).toBe(200); 
    expect(response.data.id).toBe(10);    
    expect(typeof response.data.title).toBe('string'); 
  });
    
  
  test('GET /users/1/albums should return the album with ID 5', async () => {
    const response = await axios.get('https://jsonplaceholder.typicode.com/users/1/albums');
    expect(response.status).toBe(200); 
    expect(Array.isArray(response.data)).toBe(true);  
    expect(response.data[4].userId).toBe(1);
    expect(typeof response.data[4].userId).toBe("number");
  });
   test('POST / ullam nobis libero sapiente ad optio sin', async () => {
    const payload = {
      userId: 2,
      id: 12,
      title: 'Post TO DO',
      completed: true,
      
    };
     const response = await axios.post('https://jsonplaceholder.typicode.com/todos', payload);
    expect(response.status).toBe(201); 
    expect(response.data.title).toBe(payload.title); 
    expect(response.data).toHaveProperty('id'); 
  });
