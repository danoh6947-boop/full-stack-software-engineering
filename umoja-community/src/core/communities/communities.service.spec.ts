import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { CommunitiesService } from './communities.service';

describe('CommunitiesService', () => {
  let service: CommunitiesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CommunitiesService],
    }).compile();

    service = module.get<CommunitiesService>(CommunitiesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return an empty array when no communities exist', () => {
    expect(service.findAll()).toEqual([]);
  });

  it('should create and store a new community', () => {
    const dto = {
      name: 'Technology Community',
      description: 'A community for developers',
      type: 'Technology',
    };

    const result = service.create(dto);

    expect(result).toMatchObject(dto);
    expect(result.id).toBeDefined();
    expect(result.createdAt).toBeInstanceOf(Date);
    expect(service.findAll()).toContainEqual(result);
  });

  it('should return all created communities', () => {
    service.create({
      name: 'Technology Community',
      description: 'A community for developers',
      type: 'Technology',
    });

    service.create({
      name: 'Sports Community',
      description: 'A community for sports lovers',
      type: 'Sports',
    });

    expect(service.findAll()).toHaveLength(2);
  });

  it('should search communities by name without case sensitivity', () => {
    service.create({
      name: 'Technology Community',
      description: 'A community for developers',
      type: 'Technology',
    });

    const result = service.findAll('technology');

    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('Technology Community');
  });

  it('should return a community by its ID', () => {
    const created = service.create({
      name: 'Technology Community',
      description: 'A community for developers',
      type: 'Technology',
    });

    expect(service.findOne(created.id)).toEqual(created);
  });

  it('should throw NotFoundException when a community does not exist', () => {
    expect(() => service.findOne('invalid-id')).toThrow(
      NotFoundException,
    );
  });
});
