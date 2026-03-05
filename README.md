# Hijri-Gregorian API

Convert dates between Hijri and Gregorian calendars.

## Installation

```bash
npm install
```

## Usage

```bash
npm start        # Production
npm run dev      # Development
```

The server runs on `http://localhost:3000`

## API Endpoints

**Gregorian to Hijri:**
```bash
GET /api/gregorian-to-hijri?date=2025-03-05
```

**Hijri to Gregorian:**
```bash
GET /api/hijri-to-gregorian?date=1446-09-04
```

## Response

```json
{
  "status": 200,
  "date": "1446-09-04"
}
```

