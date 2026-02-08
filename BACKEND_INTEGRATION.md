# Backend Integration Guide

## Quick Start: Connecting Your APIs

All mock data is centralized in `services/mockData.ts`. Here's how to connect your backend.

### 1. Create API Service Layer

Create `services/api.ts`:

```typescript
import { MOCK_LANDS, MOCK_USERS, MOCK_TRANSACTIONS } from './mockData';

const API_BASE = 'https://your-api.com/api';

export const authService = {
login: async (email: string, password: string, role: string) => {
// Replace with real API call
const response = await fetch(`${API_BASE}/auth/login`, {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ email, password, role })
});
return response.json();
}
};

export const landService = {
getLands: async () => {
const response = await fetch(`${API_BASE}/lands`);
return response.json();
// Currently falls back to MOCK_LANDS if API fails
},

searchLand: async (id: string) => {
const response = await fetch(`${API_BASE}/lands/search?id=${id}`);
return response.json();
},

registerLand: async (data: any) => {
const response = await fetch(`${API_BASE}/lands`, {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify(data)
});
return response.json();
},

transferOwnership: async (landId: string, newOwner: string) => {
const response = await fetch(`${API_BASE}/lands/${landId}/transfer`, {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ newOwner })
});
return response.json();
}
};

export const auditService = {
getAuditLogs: async () => {
const response = await fetch(`${API_BASE}/audit-logs`);
return response.json();
}
};
```

### 2. Update LoginScreen

Replace mock auth with API call:

```typescript
const handleLogin = async () => {
try {
const user = await authService.login(email, password, selectedRole);
// Navigate based on response
navigation.reset({
index: 0,
routes: [{ name: 'AdminDashboard', params: { user } }]
});
} catch (error) {
setError('Login failed');
}
};
```

### 3. Update Dashboard Screens

Load data from API:

```typescript
import { useEffect, useState } from 'react';
import { landService } from '../services/api';

export default function ViewLandRecords({ navigation }) {
const [lands, setLands] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
const fetchLands = async () => {
try {
const data = await landService.getLands();
setLands(data);
} catch (error) {
console.error('Failed to fetch lands', error);
} finally {
setLoading(false);
}
};

fetchLands();
}, []);

// Now use 'lands' instead of MOCK_LANDS
// ...
}
```

### 4. Update Forms

Submit real data:

```typescript
const handleSubmit = async () => {
try {
const result = await landService.registerLand({
ownerName: formData.ownerName,
ownerEmail: formData.ownerEmail,
location: formData.landLocation,
area: formData.landArea
});

setSuccessMessage('Land registered successfully!');
} catch (error) {
Alert.alert('Error', 'Failed to register land');
}
};
```

## API Endpoints Reference

Your backend should implement:

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/refresh` - Refresh token

### Lands
- `GET /api/lands` - Get all lands
- `GET /api/lands/:id` - Get land by ID
- `GET /api/lands/search?q=` - Search lands
- `POST /api/lands` - Register new land
- `PUT /api/lands/:id` - Update land
- `DELETE /api/lands/:id` - Delete land

### Ownership
- `GET /api/lands/:id/owner` - Get ownership info
- `POST /api/lands/:id/verify-ownership` - Verify ownership
- `POST /api/lands/:id/transfer` - Transfer ownership

### Transactions
- `GET /api/transactions` - Get all transactions
- `GET /api/transactions/:landId` - Get land transactions
- `POST /api/transactions` - Create transaction

### Audit
- `GET /api/audit-logs` - Get audit logs
- `GET /api/audit-logs/:id` - Get specific log

### Users
- `GET /api/users/:id` - Get user profile
- `GET /api/users/properties/:id` - Get user properties

## Error Handling Pattern

```typescript
const handleApiCall = async () => {
setLoading(true);
setError(null);

try {
const result = await apiService.someMethod();
setData(result);
} catch (error) {
if (error.response?.status === 401) {
// Token expired - redirect to login
navigation.reset({ routes: [{ name: 'Login' }] });
} else if (error.response?.status === 403) {
setError('You do not have permission for this action');
} else {
setError('An error occurred. Please try again.');
}
} finally {
setLoading(false);
}
};
```

## Document Upload

Update `RegisterLand.tsx`:

```typescript
import * as DocumentPicker from 'expo-document-picker';

const handleUploadDocuments = async () => {
const result = await DocumentPicker.getDocumentAsync({
type: '*/*'
});

if (result.type === 'success') {
// Upload to your backend
const formData = new FormData();
formData.append('document', {
uri: result.uri,
type: result.mimeType,
name: result.name
});

const response = await fetch(`${API_BASE}/documents/upload`, {
method: 'POST',
body: formData
});

const uploadedDoc = await response.json();
setFormData(prev => ({
...prev,
documents: [...prev.documents, uploadedDoc]
}));
}
};
```

## Token Management

```typescript
import AsyncStorage from '@react-native-async-storage/async-storage';

export const tokenService = {
save: async (token: string) => {
await AsyncStorage.setItem('authToken', token);
},

get: async () => {
return await AsyncStorage.getItem('authToken');
},

remove: async () => {
await AsyncStorage.removeItem('authToken');
}
};

// Add to API interceptor
const api = async (endpoint: string, options: any = {}) => {
const token = await tokenService.get();
const headers = {
...options.headers,
Authorization: `Bearer ${token}`
};

return fetch(`${API_BASE}${endpoint}`, { ...options, headers });
};
```

## Loading & Error States

Add loading indicators and error displays to all screens:

```typescript
import { ActivityIndicator } from 'react-native';

{loading && <ActivityIndicator color={COLORS.primary} />}
{error && <Text style={styles.error}>{error}</Text>}
{data && <YourComponent data={data} />}
```

## Real-time Updates

For real-time data, integrate WebSocket or polling:

```typescript
useEffect(() => {
const interval = setInterval(() => {
fetchData();
}, 5000); // Refresh every 5 seconds

return () => clearInterval(interval);
}, []);
```

## Next Steps

1. Create `services/api.ts` with your endpoints
2. Update each screen to use API calls instead of mock data
3. Add error handling and loading states
4. Implement token management
5. Add data caching if needed
6. Test with real backend

Good luck! 🚀
