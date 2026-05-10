# Spin and Weel - Shopify Discount Generator

A Netlify Function that generates dynamic discount codes for Shopify stores.

## Setup

1. Clone the repository
2. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
3. Add your Shopify credentials to `.env`:
   - `SHOP_DOMAIN`: Your Shopify store domain
   - `SHOPIFY_TOKEN`: Your Shopify Admin API access token

## Deployment on Netlify

1. Push this repository to GitHub
2. Connect your GitHub repo to Netlify
3. Set environment variables in Netlify dashboard:
   - `SHOP_DOMAIN`
   - `SHOPIFY_TOKEN`
4. Deploy

## API Usage

**Endpoint:** `/.netlify/functions/create-discount`

**Method:** POST

**Request body:**
```json
{
  "discount_percent": 25
}
```

**Response:**
```json
{
  "code": "MAKH25-ABC12",
  "expires_at": "2026-05-11T11:47:13.123Z"
}
```

## Features

- Generates unique discount codes with prefix "MAKH"
- Codes expire after 24 hours
- Single-use discount codes
- Automatic Shopify API integration
