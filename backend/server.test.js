const request = require('supertest');
const app = require('./server');

describe('Image Gallery API', () => {
  test('POST /upload - should upload an image', async () => {
    const response = await request(app)
      .post('/upload')
      .attach('image', Buffer.from('fake image data'), 'test.jpg')
      .expect(200);
    
    expect(response.body).toHaveProperty('id');
    expect(response.body.filename).toBe('test.jpg');
  });

  test('POST /upload - should reject files over 3MB', async () => {
    const largeBuffer = Buffer.alloc(4 * 1024 * 1024); // 4MB
    await request(app)
      .post('/upload')
      .attach('image', largeBuffer, 'large.jpg')
      .expect(413);
  });

  test('GET /images - should return list of images', async () => {
    const response = await request(app)
      .get('/images')
      .expect(200);
    
    expect(Array.isArray(response.body)).toBe(true);
  });

  test('DELETE /images/:id - should delete an image', async () => {
    // First upload an image
    const uploadResponse = await request(app)
      .post('/upload')
      .attach('image', Buffer.from('fake image data'), 'test.jpg');
    
    const imageId = uploadResponse.body.id;
    
    // Then delete it
    await request(app)
      .delete(`/images/${imageId}`)
      .expect(200);
  });
});