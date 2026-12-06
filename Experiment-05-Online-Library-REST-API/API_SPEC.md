# Online Library REST API Specification (Experiment 5)

Base URL: `http://localhost:4005/api/v1`

## Collaborative Resource Design

| Resource | Method | Endpoint | Query / Body Parameters | Success Status |
|---|---|---|---|---|
| Books | `GET` | `/books` | `search`, `category`, `page`, `limit` | `200 OK` |
| Books | `GET` | `/books/:id` | Route param `id` | `200 OK` / `404` |
| Books | `POST` | `/books` | `title`, `author`, `isbn`, `category`, `totalCopies` | `201 Created` |
| Books | `PUT` | `/books/:id` | Partial/full book fields | `200 OK` |
| Books | `DELETE` | `/books/:id` | Route param `id` | `200 OK` |
| Members | `GET` | `/members` | `department` | `200 OK` |
| Members | `GET` | `/members/:id` | Route param `id` | `200 OK` |
| Members | `POST` | `/members` | `name`, `email`, `admissionNo`, `department` | `201 Created` |
| Borrow | `GET` | `/borrow` | `status` (`issued` / `returned`) | `200 OK` |
| Borrow | `POST` | `/borrow/issue` | `bookId`, `memberId`, `days` (default 14) | `201 Created` |
| Borrow | `PUT` | `/borrow/return/:id` | Borrow record `id` | `200 OK` |

## Standard Error Codes
- `400 Bad Request`: Missing required fields, invalid ObjectId, or zero available copies.
- `404 Not Found`: Book, member, or borrow record does not exist.
- `409 Conflict`: Duplicate ISBN or member email / active borrow already exists.
- `500 Internal Server Error`: Unexpected server/database failure.
