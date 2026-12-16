import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Community } from './community.model';
import { CreateCommunityDto } from './dto/create-community.dto';

@Injectable()
export class CommunitiesService {
  private communities: Community[] = [];

  // GET all communities and search by name
  findAll(search?: string): Community[] {
    if (!search) {
      return this.communities;
    }

    return this.communities.filter((community) =>
      community.name.toLowerCase().includes(search.toLowerCase()),
    );
  }

  // GET one community by ID
  findOne(id: string): Community {
    const community = this.communities.find(
      (item) => item.id === id,
    );

    if (!community) {
      throw new NotFoundException(
        `Community with ID ${id} not found`,
      );
    }

    return community;
  }

  // POST create a community
  create(dto: CreateCommunityDto): Community {
    const community: Community = {
      id: randomUUID(),
      name: dto.name,
      description: dto.description,
      type: dto.type,
      createdAt: new Date(),
    };

    this.communities.push(community);

    return community;
  }
}
