## 4. API

All endpoints use the global `/api` prefix.

| Method | Endpoint | Description | Success Status |
|---|---|---|---|
| GET | /api/communities | Get all communities | 200 OK |
| GET | /api/communities?search=name | Search communities by name | 200 OK |
| GET | /api/communities/:id | Get one community by ID | 200 OK |
| POST | /api/communities | Create a new community | 201 Created |

### Error Handling
- 404 Not Found: Returned when a community ID does not exist.

### Data Storage
- Community records are stored in an in-memory array.
- Data is temporary and will be lost when the application restarts.
