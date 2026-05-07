# ebike backend (auth + profile sync)

## Setup

```bash
cd backend
npm install
copy .env.example .env
```

Edit `.env` and set a strong `JWT_SECRET`.

## Run

```bash
npm run dev
```

## Endpoints

- `GET /health`
- `POST /auth/register` → `{ email, password }` → `{ token, user }`
- `POST /auth/login` → `{ email, password }` → `{ token, user }`
- `GET /me` (Bearer token)
- `GET /me/profile` (Bearer token)
- `PUT /me/profile` (Bearer token) body:

```json
{
  "riderName": "Shreyas",
  "wheelSize": "26\"",
  "contactNumber": "+91 90000 00000",
  "warrantyStatus": "Active",
  "deviceType": "Standard"
}
```

