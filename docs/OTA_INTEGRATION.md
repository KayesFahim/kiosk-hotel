# OTA Integration Guide

## Overview

This document provides detailed instructions for integrating with Online Travel Agency (OTA) platforms to enable automated room distribution and booking management.

## Supported OTA Platforms

1. **Booking.com** - World's leading accommodation booking platform
2. **Agoda** - Popular in Asia-Pacific region
3. **Expedia** - Major global travel platform
4. **Airbnb** - Home and experience booking platform
5. **Trip.com** - Leading Asian travel service provider

## Architecture

### Channel Manager Pattern

Our system uses an adapter pattern to provide a unified interface for all OTA integrations:

```typescript
interface OTAAdapter {
  connect(credentials: OTACredentials): Promise<void>;
  syncInventory(rooms: Room[]): Promise<void>;
  syncRates(rates: Rate[]): Promise<void>;
  fetchReservations(from: Date, to: Date): Promise<Reservation[]>;
  updateReservation(id: string, data: ReservationUpdate): Promise<void>;
  cancelReservation(id: string): Promise<void>;
}
```

## Integration Setup

### 1. Booking.com Integration

**API Type**: XML API (Booking.com Connectivity API)

**Prerequisites**:
- Active Booking.com partner account
- Property listed on Booking.com
- API credentials from Partner Hub

**Configuration**:
```bash
BOOKING_API_KEY=your_api_key
BOOKING_API_SECRET=your_api_secret
BOOKING_HOTEL_ID=your_hotel_id
```

**Endpoints**:
- Inventory Update: `/xml/availability`
- Rate Update: `/xml/rates`
- Reservations: `/xml/reservations`

**Rate Limits**:
- 10 requests per second
- 1000 requests per hour

**Documentation**: https://connect.booking.com/user_guide/site/en-US/

---

### 2. Agoda Integration

**API Type**: YCS (Yield Control System) API

**Prerequisites**:
- Agoda partner account
- Hotel ID from Agoda
- API access enabled

**Configuration**:
```bash
AGODA_API_KEY=your_api_key
AGODA_API_SECRET=your_api_secret
AGODA_HOTEL_ID=your_hotel_id
```

**Endpoints**:
- Inventory: `/YCS/SetInventory`
- Rates: `/YCS/SetRates`
- Bookings: `/YCS/GetBookings`

**Rate Limits**:
- 5 requests per second

**Documentation**: https://www.agoda.com/partners/partnerhub

---

### 3. Expedia Integration

**API Type**: EQC (Expedia QuickConnect)

**Prerequisites**:
- Expedia Partner Central account
- Property onboarded
- EQC API credentials

**Configuration**:
```bash
EXPEDIA_API_KEY=your_api_key
EXPEDIA_API_SECRET=your_api_secret
EXPEDIA_HOTEL_ID=your_hotel_id
```

**Endpoints**:
- Availability & Rates: `/products/v1/properties/{propertyId}/roomTypes/{roomTypeId}/ratePlans/{ratePlanId}/availability`
- Reservations: `/lodging/v1/properties/{propertyId}/reservations`

**Rate Limits**:
- 30 requests per minute

**Documentation**: https://expediaconnectivity.com/apis

---

### 4. Airbnb Integration

**API Type**: Airbnb Host API

**Prerequisites**:
- Airbnb host account
- Professional hosting tools enabled
- API key from Airbnb

**Configuration**:
```bash
AIRBNB_API_KEY=your_api_key
AIRBNB_API_SECRET=your_api_secret
AIRBNB_LISTING_ID=your_listing_id
```

**Endpoints**:
- Calendar: `/v2/calendar`
- Pricing: `/v2/pricing_settings`
- Reservations: `/v2/reservations`

**Rate Limits**:
- 100 requests per day (standard)
- 1000 requests per day (professional)

**Documentation**: https://www.airbnb.com/partner

---

### 5. Trip.com Integration

**API Type**: Trip.com Open API

**Prerequisites**:
- Trip.com supplier account
- Hotel ID
- API credentials

**Configuration**:
```bash
TRIP_API_KEY=your_api_key
TRIP_API_SECRET=your_api_secret
TRIP_HOTEL_ID=your_hotel_id
```

**Endpoints**:
- Inventory: `/hotel/inventory/update`
- Price: `/hotel/price/update`
- Orders: `/hotel/order/list`

**Rate Limits**:
- 10 requests per second

**Documentation**: https://open.trip.com

---

## Synchronization Strategy

### Real-time Updates

For immediate updates, we use webhooks when available:

```
OTA Platform → Webhook → API Service → Database → Update All Channels
```

### Batch Synchronization

For platforms without webhooks, we use scheduled batch sync:

```typescript
// Run every 15 minutes
scheduledSync({
  interval: '*/15 * * * *',
  tasks: [
    'syncInventory',
    'syncRates',
    'fetchNewReservations'
  ]
});
```

### Conflict Resolution

When conflicts occur (e.g., double booking), we use the following strategy:

1. **Last Write Wins**: Most recent update takes precedence
2. **Overbooking Prevention**: System blocks new reservations if inventory = 0
3. **Manual Review**: Admin dashboard shows conflicts for manual resolution
4. **Audit Trail**: All changes logged in `OTASyncLog` table

## Data Mapping

### Room Types

Each OTA has different room type naming. Create mappings in the admin dashboard:

| Internal Type | Booking.com | Agoda | Expedia | Airbnb |
|--------------|-------------|--------|---------|--------|
| Standard Room | Standard Double | Standard | Standard Room | Private Room |
| Deluxe Room | Superior Double | Deluxe | Deluxe Room | Private Room |
| Suite | Junior Suite | Suite | Suite | Entire Place |

### Rate Plans

Map your rate plans to OTA equivalents:

| Internal Plan | Booking.com | Agoda | Expedia |
|--------------|-------------|--------|---------|
| Standard Rate | Standard | Advance Purchase | Retail |
| Early Bird | Non-refundable | Early Bird | Member |
| Last Minute | Mobile Exclusive | Last Minute | Opaque |

## Testing

### Sandbox Environments

All OTAs provide sandbox/test environments:

```bash
# Booking.com Test
BOOKING_API_URL=https://distribution-xml.booking.com/test

# Expedia Test
EXPEDIA_API_URL=https://test.ean.com

# Agoda Test
AGODA_API_URL=https://sandboxapis.agoda.com
```

### Test Credentials

Request test credentials from each OTA's partner support.

## Monitoring

### Health Checks

Monitor OTA connection status:

```typescript
// Check every 5 minutes
healthCheck({
  interval: 300000,
  checks: [
    'booking.com',
    'agoda',
    'expedia',
    'airbnb',
    'trip.com'
  ]
});
```

### Alerts

Set up alerts for:
- Failed syncs (>3 consecutive failures)
- API rate limit warnings (>80% of limit)
- Connection timeouts
- Authentication failures

### Metrics

Track key metrics:
- Sync success rate
- Average sync duration
- API response times
- Number of reservations per channel

## Error Handling

### Common Errors

| Error | Cause | Solution |
|-------|-------|----------|
| 401 Unauthorized | Invalid credentials | Refresh API keys |
| 429 Rate Limit | Too many requests | Implement backoff |
| 503 Service Unavailable | OTA maintenance | Retry later |
| 400 Bad Request | Invalid data format | Check data mapping |

### Retry Logic

```typescript
async function syncWithRetry(operation: () => Promise<void>, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      await operation();
      return;
    } catch (error) {
      if (i === maxRetries - 1) throw error;
      await sleep(2 ** i * 1000); // Exponential backoff
    }
  }
}
```

## Best Practices

1. **Rate Limiting**: Always respect OTA rate limits
2. **Batch Updates**: Group updates when possible to reduce API calls
3. **Error Logging**: Log all errors with context for debugging
4. **Graceful Degradation**: If one channel fails, others continue working
5. **Regular Testing**: Test integrations monthly to catch breaking changes
6. **Version Management**: Track OTA API versions and plan upgrades
7. **Security**: Never log sensitive credentials
8. **Monitoring**: Set up dashboards to visualize OTA performance

## Troubleshooting

### Connection Issues

```bash
# Test OTA connectivity
curl -X POST https://distribution-xml.booking.com/test \
  -H "Authorization: Basic BASE64_CREDENTIALS" \
  -d @test-payload.xml
```

### Sync Failures

Check logs in admin dashboard:
- Navigate to OTA > Sync Logs
- Filter by channel and date
- Review error messages
- Retry failed syncs manually

### Rate Parity Issues

Ensure rates are consistent across all channels:
```sql
SELECT roomTypeId, date, rate, provider
FROM rates
WHERE date = '2024-01-15'
ORDER BY roomTypeId, provider;
```

## Support Contacts

| OTA | Support Email | Support Portal |
|-----|--------------|----------------|
| Booking.com | partnersupport@booking.com | https://admin.booking.com |
| Agoda | partnersupport@agoda.com | https://partner.agoda.com |
| Expedia | partnersupport@expedia.com | https://expediapartnercentral.com |
| Airbnb | partners@airbnb.com | https://www.airbnb.com/help |
| Trip.com | support@trip.com | https://supplier.trip.com |

## Conclusion

Proper OTA integration is critical for maximizing room distribution and revenue. Follow this guide to ensure reliable, automated channel management across all platforms.
