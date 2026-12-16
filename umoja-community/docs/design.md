# Umoja Community – System Design

## 1. User Stories

1. As a visitor, I want to view all available communities.
2. As a member, I want to search communities by name.
3. As a member, I want to view details of a specific community.
4. As a member, I want to create a new community.
5. As an admin, I want to manage community information.
6. As an admin, I want to manage users and memberships.
7. As a member, I want to join a community.
8. As a member, I want to create posts and comments.

## 2. Roles

### Admin
- Manage users.
- Create, update and delete communities.
- Manage memberships.
- Monitor community activities.

### Member
- View communities.
- Search communities.
- View community details.
- Create communities.
- Join communities.
- Create posts and comments.

## 3. Entities

### User
- id: string
- fullName: string
- email: string
- password: string
- role: Admin or Member
- createdAt: Date

### Community
- id: string
- name: string
- description: string
- type: string
- createdAt: Date

### Membership
- id: string
- userId: string
- communityId: string
- joinedAt: Date
- status: string

### Post
- id: string
- userId: string
- communityId: string
- title: string
- content: string
- createdAt: Date

### Comment
- id: string
- postId: string
- userId: string
- content: string
- createdAt: Date

## 4. API

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/communities | Get all communities |
| GET | /api/communities?search=name | Search communities |
| GET | /api/communities/:id | Get one community |
| POST | /api/communities | Create a community |
