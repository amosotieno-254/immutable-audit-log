# Immutable Audit Log Service

## What This Service Does

This is a REST API that records audit events in a write-only system.

Once an event is saved:
- It cannot be edited
- It cannot be deleted
- It remains permanently stored for auditing purposes

This ensures full traceability of actions in the system.

---

## Setup & Configuration

Create a `.env` file in the root of the project:

PORT=5000  
DATABASE_URL=your_database_url  

Install dependencies:

npm install

---

## Running the Server

Start the server in development mode:

npm run dev

The API will run at:

http://localhost:5000

---

## The Event Shape

Every audit event must include the following fields:

### Required fields
- actor_id → The person or system performing the action
- action → The action being performed (e.g. create, update, delete)
- resource_type → The type of resource being acted on (e.g. invoice, user)
- resource_id → The unique ID of the resource

### Optional fields
- before_state → The data before the change (if applicable)
- after_state → The data after the change (if applicable)
- ip_address → The IP address of the request
- user_agent → The client or browser making the request

---

## Recording an Event (POST /events)

This endpoint creates a single audit event.

Example request:

POST /events

{
  "actor_id": "123",
  "action": "create",
  "resource_type": "invoice",
  "resource_id": "INV001"
}

---

## Recording a Batch (POST /events/bulk)

This endpoint allows multiple events to be created at once.

Rules:
- Maximum of 100 events per request
- If one event is invalid, the entire batch is rejected
- The operation is atomic (all or nothing)

---

## Querying Events (GET /events)

This endpoint retrieves stored events.

You can filter by:
- actor_id
- action
- resource_type
- resource_id

You can also paginate results using:
- limit → number of results to return
- offset → number of results to skip

---

## Get Event by ID (GET /events/:id)

Returns a single event using its unique ID.

If the event does not exist, a 404 response is returned.

---

## Write-Only Design (Important)

This system is designed to be write-only.

This means:
- No UPDATE endpoints exist
- No DELETE endpoints exist
- Once data is written, it cannot be changed through the API

This is important because it ensures:
- Audit logs cannot be tampered with
- Historical data remains accurate
- All actions are traceable

---

## API Endpoints Summary

- POST /events → Create a single event
- POST /events/bulk → Create multiple events
- GET /events → List and filter events
- GET /events/:id → Get a single event

---

## Known Limitations

- No authentication layer implemented
- No rate limiting implemented
- Basic validation only (can be extended)

---

## Testing

You can test the API using Postman:

- Create event → POST /events
- Bulk events → POST /events/bulk
- Get events → GET /events
- Get by ID → GET /events/:id