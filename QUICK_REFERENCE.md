# QuickSight Embedding - Quick Reference Guide

## Backend API

### Endpoint
```
GET http://localhost:8080/get-embed-url
```

### Response
```json
{
  "embedUrl": "https://...",
  "status": "success",
  "dashboardId": "...",
  "accountId": "..."
}
```

## Frontend Integration

### 1. Include SDK
```html
<script src="https://unpkg.com/amazon-quicksight-embedding-sdk@2.10.1/dist/quicksight-embedding-js-sdk.min.js"></script>
```

### 2. Initialize & Embed
```javascript
// Get embed URL
const response = await fetch('http://localhost:8080/get-embed-url');
const { embedUrl } = await response.json();

// Create context
const { createEmbeddingContext } = QuickSightEmbedding;
const context = await createEmbeddingContext();

// Embed dashboard
const dashboard = await context.embedDashboard({
  url: embedUrl,
  container: '#qs-container',
  height: '700px',
  width: '100%'
});
```

### 3. Apply Filter
```javascript
// Get filter groups
const sheetId = await dashboard.getSelectedSheetId();
const filterGroups = await dashboard.getFilterGroupsForSheet(sheetId);

// Update filter
await dashboard.updateFilterGroups([{
  FilterGroupId: filterGroups[0].FilterGroupId,
  Status: 'ENABLED',
  Filters: [{
    CategoryFilter: {
      FilterId: 'your-filter-id',
      Column: {
        DataSetIdentifier: 'leads',
        ColumnName: 'project_city_id'
      },
      Configuration: {
        CustomFilterListConfiguration: {
          MatchOperator: 'CONTAINS',
          CategoryValues: ['New York', 'Los Angeles'],
          NullOption: 'NON_NULLS_ONLY'
        }
      }
    }
  }]
}]);
```

## Configuration

### Backend (`server.js`)
```javascript
AWS_ACCOUNT_ID = '963702342387'
DASHBOARD_ID = '0e3e703e-c8f9-45f9-abef-e04ebfb7dfd9'
REGION = 'ap-south-1'
```

### Frontend Filter Config
```javascript
FILTER_COLUMN = 'project_city_id'
DATA_SET_IDENTIFIER = 'leads'
MATCH_OPERATOR = 'CONTAINS'  // or 'EQUALS', 'STARTS_WITH', etc.
```

## Common Operations

### Get Filter Groups
```javascript
const sheetId = await dashboard.getSelectedSheetId();
const groups = await dashboard.getFilterGroupsForSheet(sheetId);
```

### Clear Filters
```javascript
const groups = await dashboard.getFilterGroupsForSheet(sheetId);
const disabled = groups.map(g => ({ ...g, Status: 'DISABLED' }));
await dashboard.updateFilterGroups(disabled);
```

### Refresh Dashboard
```javascript
await dashboard.refresh();
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Dashboard not loading | Check backend is running, verify embed URL |
| Filters not working | Wait 3-5s after dashboard loads, verify filter group ID |
| CORS errors | Ensure `app.use(cors())` in backend |
| Session expired | Re-fetch embed URL (expires after 600 min) |

## Match Operators

- `EQUALS` - Exact match
- `CONTAINS` - Contains substring
- `STARTS_WITH` - Starts with
- `ENDS_WITH` - Ends with
- `DOES_NOT_EQUAL` - Not equal
- `DOES_NOT_CONTAIN` - Does not contain

---

For detailed documentation, see `QUICKSIGHT_EMBEDDING_POC_DOCUMENTATION.md`


