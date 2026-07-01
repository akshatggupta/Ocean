# API Documentation

This document describes the API endpoints available in the OceanData backend.

## Base URL

```
http://localhost:3000/api
```

## Authentication

Currently, the API supports optional authentication. Include auth tokens in request headers if required.

```
Authorization: Bearer <token>
```

## Ocean Data Endpoints

### Get Ocean Data

Retrieve current ocean data for a specific location.

**Endpoint:** `GET /api/ocean/data`

**Query Parameters:**
- `latitude` (number, required): Latitude coordinate
- `longitude` (number, required): Longitude coordinate
- `depth` (number, optional): Depth in meters (default: surface)

**Response:**
```json
{
  "status": "success",
  "data": {
    "temperature": 24.5,
    "salinity": 35.2,
    "depth": 0,
    "waveHeight": 1.2,
    "windSpeed": 15.3,
    "timestamp": "2024-01-15T10:30:00Z"
  }
}
```

**Status Codes:**
- `200 OK` - Data retrieved successfully
- `400 Bad Request` - Missing or invalid parameters
- `500 Internal Server Error` - Server error

---

### Get Historical Data

Retrieve historical ocean data for analysis.

**Endpoint:** `GET /api/ocean/history`

**Query Parameters:**
- `latitude` (number, required): Latitude coordinate
- `longitude` (number, required): Longitude coordinate
- `startDate` (string, required): ISO 8601 date format
- `endDate` (string, required): ISO 8601 date format
- `interval` (string, optional): Data interval - `hourly`, `daily`, `weekly` (default: daily)

**Response:**
```json
{
  "status": "success",
  "data": [
    {
      "timestamp": "2024-01-14T10:30:00Z",
      "temperature": 24.2,
      "salinity": 35.1
    },
    {
      "timestamp": "2024-01-15T10:30:00Z",
      "temperature": 24.5,
      "salinity": 35.2
    }
  ]
}
```

---

## Chat Endpoints

### Send Chat Message

Send a message to the AI assistant for ocean data queries.

**Endpoint:** `POST /api/chat/message`

**Request Body:**
```json
{
  "message": "What's the current temperature in the Atlantic Ocean?",
  "latitude": 40.7128,
  "longitude": -74.0060
}
```

**Response:**
```json
{
  "status": "success",
  "reply": "The current temperature at that location is approximately 24.5°C.",
  "relevantData": {
    "temperature": 24.5,
    "salinity": 35.2
  }
}
```

**Status Codes:**
- `200 OK` - Message processed successfully
- `400 Bad Request` - Invalid message or parameters
- `503 Service Unavailable` - AI service unavailable

---

## Error Responses

All errors follow this format:

```json
{
  "status": "error",
  "message": "Descriptive error message",
  "code": "ERROR_CODE"
}
```

**Common Error Codes:**
- `INVALID_COORDINATES` - Invalid latitude/longitude
- `DATA_NOT_AVAILABLE` - No data available for requested location/time
- `AUTH_REQUIRED` - Authentication required for this endpoint
- `RATE_LIMIT_EXCEEDED` - Too many requests
- `INTERNAL_ERROR` - Server error

---

## Rate Limiting

- Limit: 100 requests per minute per IP
- Headers in response:
  - `X-RateLimit-Limit`: Maximum requests allowed
  - `X-RateLimit-Remaining`: Requests remaining
  - `X-RateLimit-Reset`: Unix timestamp when limit resets

---

## Response Format

All successful responses follow this structure:

```json
{
  "status": "success|error",
  "data": {},
  "timestamp": "2024-01-15T10:30:00Z"
}
```

---

## Examples

### Using cURL

```bash
# Get current ocean data
curl "http://localhost:3000/api/ocean/data?latitude=40.7128&longitude=-74.0060"

# Get historical data
curl "http://localhost:3000/api/ocean/history?latitude=40.7128&longitude=-74.0060&startDate=2024-01-01&endDate=2024-01-15"
```

### Using JavaScript/Fetch

```javascript
const response = await fetch('/api/ocean/data?latitude=40.7128&longitude=-74.0060');
const data = await response.json();
console.log(data);
```

---

## Webhooks (Future)

Support for webhooks to push data updates is planned for future versions.

---

## Version History

- **v1.0** (Current) - Initial API release

---

For more information or issues, please open an issue on GitHub.
