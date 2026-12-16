import { Test, TestingModule } from '@nestjs/testing';
import { CommunitiesController } from './communities.controller';
import { CommunitiesService } from './communities.service';

describe('CommunitiesController', () => {
  let controller: CommunitiesController;

  const mockCommunitiesService = {
    findAll: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      controllers: [CommunitiesController],
      providers: [
        {
          provide: CommunitiesService,
          useValue: mockCommunitiesService,
        },
      ],
    }).compile();

    controller = module.get<CommunitiesController>(
      CommunitiesController,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should return all communities', () => {
    const communities = [
      {
        id: '1',
        name: 'Technology Community',
        description: 'A community for developers',
        type: 'Technology',
        createdAt: new Date(),
      },
    ];

    mockCommunitiesService.findAll.mockReturnValue(communities);

    expect(controller.findAll()).toEqual(communities);
    expect(mockCommunitiesService.findAll).toHaveBeenCalledWith(undefined);
  });

  it('should search communities by name', () => {
    mockCommunitiesService.findAll.mockReturnValue([]);

    controller.findAll('Technology');

    expect(mockCommunitiesService.findAll).toHaveBeenCalledWith(
      'Technology',
    );
  });

  it('should return a community by ID', () => {
    const community = {
      id: '1',
      name: 'Technology Community',
      description: 'A community for developers',
      type: 'Technology',
      createdAt: new Date(),
    };

    mockCommunitiesService.findOne.mockReturnValue(community);

    expect(controller.findOne('1')).toEqual(community);
    expect(mockCommunitiesService.findOne).toHaveBeenCalledWith('1');
  });

  it('should create a community', () => {
    const dto = {
      name: 'Technology Community',
      description: 'A community for developers',
      type: 'Technology',
    };

    const community = {
      id: '1',
      ...dto,
      createdAt: new Date(),
    };

    mockCommunitiesService.create.mockReturnValue(community);

    expect(controller.create(dto)).toEqual(community);
    expect(mockCommunitiesService.create).toHaveBeenCalledWith(dto);
  });
});
