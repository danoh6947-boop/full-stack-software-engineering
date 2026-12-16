import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('Communities API (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();

    // Apply the same global prefix used by the real application.
    app.setGlobalPrefix('api');

    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('POST /api/communities - should create a community', async () => {
    const response = await request(app.getHttpServer())
      .post('/api/communities')
      .send({
        name: 'Technology Community',
        description: 'A community for developers',
        type: 'Technology',
      })
      .expect(201);

    expect(response.body).toHaveProperty('id');
    expect(response.body.name).toBe('Technology Community');
    expect(response.body.type).toBe('Technology');
    expect(response.body).toHaveProperty('createdAt');
  });

  it('GET /api/communities - should return all communities', async () => {
    await request(app.getHttpServer())
      .post('/api/communities')
      .send({
        name: 'Technology Community',
        description: 'A community for developers',
        type: 'Technology',
      })
      .expect(201);

    const response = await request(app.getHttpServer())
      .get('/api/communities')
      .expect(200);

    expect(response.body).toHaveLength(1);
    expect(response.body[0].name).toBe('Technology Community');
  });

  it('GET /api/communities?search=Technology - should filter communities', async () => {
    await request(app.getHttpServer())
      .post('/api/communities')
      .send({
        name: 'Technology Community',
        description: 'A community for developers',
        type: 'Technology',
      });

    await request(app.getHttpServer())
      .post('/api/communities')
      .send({
        name: 'Sports Community',
        description: 'A community for sports lovers',
        type: 'Sports',
      });

    const response = await request(app.getHttpServer())
      .get('/api/communities?search=Technology')
      .expect(200);

    expect(response.body).toHaveLength(1);
    expect(response.body[0].name).toBe('Technology Community');
  });

  it('GET /api/communities/:id - should return a community by ID', async () => {
    const created = await request(app.getHttpServer())
      .post('/api/communities')
      .send({
        name: 'Technology Community',
        description: 'A community for developers',
        type: 'Technology',
      })
      .expect(201);

    const response = await request(app.getHttpServer())
      .get(`/api/communities/${created.body.id}`)
      .expect(200);

    expect(response.body.id).toBe(created.body.id);
    expect(response.body.name).toBe('Technology Community');
  });

  it('GET /api/communities/:id - should return 404 for a missing community', async () => {
    await request(app.getHttpServer())
      .get('/api/communities/invalid-id')
      .expect(404);
  });
});
