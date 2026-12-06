# Frontend Documentation

## Overview

React frontend application configuration and patterns.

## Technology Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.x | Component library |
| TypeScript | 5.x | Type safety |
| Vite | 5.x | Build tool |
| React Router | 6.x | Routing |
| Axios | 1.x | HTTP client |
| TanStack Query | 5.x | Server state |
| React Hook Form | 7.x | Form handling |
| Zod | 3.x | Schema validation |
| Tailwind CSS | 3.x | Styling |
| Vitest | 1.x | Testing |

## Folder Structure

```
src/
├── assets/            # Images, fonts, static files
├── components/        # Reusable UI components
├── features/          # Feature-specific components
│   ├── auth/          # Login, register, auth UI
│   └── users/         # User management UI
├── hooks/             # Custom React hooks
│   └── useApi.ts      # Generic API hook
├── layouts/           # Page layouts (Header, Sidebar)
├── lib/               # Third-party library wrappers
├── pages/             # Route-level components
├── routes/            # React Router configuration
├── services/          # API client services
│   └── api.ts         # Central API client
├── types/             # TypeScript type definitions
├── utils/             # Helper functions
├── App.tsx            # Root component
└── main.tsx           # Bootstrap file
```

## API Integration

### API Client Setup
```typescript
// services/api.ts
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000,
});

// Request interceptor
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    // Handle token refresh, errors, etc.
    return Promise.reject(error);
  }
);

export default api;
```

### Service Pattern
```typescript
// services/user.service.ts
import api from './api';
import { User, CreateUser } from '../types/user.types';

export const userService = {
  getAll: async (params?: { page?: number; limit?: number }) => {
    const response = await api.get<{
      data: User[];
      total: number;
      page: number;
      limit: number;
      totalPages: number;
    }>('/users', { params });
    return response.data;
  },

  getById: async (id: string) => {
    const response = await api.get<User>(`/users/${id}`);
    return response.data;
  },

  create: async (data: CreateUser) => {
    const response = await api.post<User>('/users', data);
    return response.data;
  },

  update: async (id: string, data: Partial<User>) => {
    const response = await api.patch<User>(`/users/${id}`, data);
    return response.data;
  },

  delete: async (id: string) => {
    await api.delete(`/users/${id}`);
  },
};
```

## State Management

### TanStack Query
```typescript
// Query client setup
import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes
      retry: 3,
    },
  },
});
```

### Using Queries
```typescript
// in component
const { data, isLoading, error } = useQuery({
  queryKey: ['users'],
  queryFn: () => userService.getAll(),
});
```

## Form Handling

### React Hook Form + Zod
```typescript
// in component
const { register, handleSubmit, formState: { errors } } = useForm<CreateUser>({
  resolver: zodResolver(schema)
});

const onSubmit = async (data: CreateUser) => {
  const user = await userService.create(data);
  router.push(`/users/${user.id}`);
};
```

## Component Patterns

### Presentational Component
```tsx
interface UserCardProps {
  user: User;
  onEdit?: (user: User) => void;
  onDelete?: (user: User) => void;
}

export const UserCard: React.FC<UserCardProps> = ({
  user,
  onEdit,
  onDelete,
}) => {
  return (
    <div className="card">
      <h3>{user.name}</h3>
      <p>{user.email}</p>
      <button onClick={() => onEdit?.(user)}>Edit</button>
      <button onClick={() => onDelete?.(user)}>Delete</button>
    </div>
  );
};
```

### Container Component (with data fetching)
```tsx
export const UserCardContainer: React.FC<{ userId: string }> = ({ userId }) => {
  const { data: user, isLoading } = useQuery({
    queryKey: ['users', userId],
    queryFn: () => userService.getById(userId),
  });

  if (isLoading) return <LoadingSpinner />;
  if (!user) return <ErrorMessage />;

  return <UserCard user={user} />;
};
```

## Routing

```typescript
// routes/App.tsx
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/users', element: <UsersPage /> },
      { path: '/users/:id', element: <UserPage /> },
      { path: '/login', element: <LoginPage /> },
    ],
  },
]);

export function App() {
  return <RouterProvider router={router} />;
}
```

## Testing

### Unit Test Pattern
```typescript
// UserCard.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { UserCard } from './UserCard';

describe('UserCard', () => {
  const mockUser = {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
  };

  it('renders user info', () => {
    render(<UserCard user={mockUser} />);
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('john@example.com')).toBeInTheDocument();
  });

  it('calls onEdit when Edit button clicked', () => {
    const onEdit = vi.fn();
    render(<UserCard user={mockUser} onEdit={onEdit} />);
    fireEvent.click(screen.getByText('Edit'));
    expect(onEdit).toHaveBeenCalledWith(mockUser);
  });
});
```

## Build & Deploy

### Build Command
```bash
pnpm build:frontend
# or
pnpm --filter frontend build
```

### Output
Static files in `apps/frontend/dist/` ready for CDN.

## Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `VITE_API_BASE_URL` | Yes | - | Backend API base URL |
| `VITE_STRIPE_PUBLISHABLE_KEY` | No | - | Stripe public key |

## Performance Optimizations

1. **Code Splitting**: Dynamic imports for routes
2. **Suspicious Loading**: `lazy()` + `Suspense()`
3. **Data Fetching**: TanStack Query caching
4. **Images**: Optimized and lazy loaded
5. **Bundle Analysis**: `pnpm analyze` script

## Browser Support

- Chrome: Last 2 versions
- Firefox: Last 2 versions
- Safari: Last 2 versions
- Edge: Last 2 versions
- iOS Safari: 14+