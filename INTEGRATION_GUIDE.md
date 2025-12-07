# Frontend-Backend Integration Guide

## Current Setup Status

### ✅ What's Already Configured
- ✅ Backend API fully built with all endpoints
- ✅ Frontend UI fully designed with all pages
- ✅ Navigation properly routes between pages
- ✅ EmailJS configured for frontend email
- ✅ Nodemailer configured for backend email

### ⚠️ What Needs Integration
- Frontend Contact form currently uses EmailJS
- Frontend Application form currently uses EmailJS
- Career/Blog pages show placeholder data
- No API calls from Frontend to Backend yet

---

## Step 1: Create Frontend API Configuration

Create file: `Frontend/src/config/api.ts`

```typescript
// Frontend API Configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 
  (import.meta.env.MODE === 'production' 
    ? 'https://api.valuekare.in/api/v1'
    : 'http://localhost:5000/api/v1');

interface ApiRequestOptions {
  method?: string;
  headers?: Record<string, string>;
  body?: any;
}

async function apiRequest(endpoint: string, options: ApiRequestOptions = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const defaultHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  const config = {
    method: options.method || 'GET',
    headers: { ...defaultHeaders, ...options.headers },
    ...(options.body && { body: JSON.stringify(options.body) }),
  };

  try {
    const response = await fetch(url, config);
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'API request failed');
    }
    
    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}

export const api = {
  // PUBLIC ENDPOINTS
  
  // Contact
  contact: {
    getInfo: () => apiRequest('/public/contact'),
    submit: (data: any) => apiRequest('/public/contact', {
      method: 'POST',
      body: data,
    }),
  },

  // Careers
  careers: {
    getAll: (params?: any) => {
      const query = new URLSearchParams(params).toString();
      return apiRequest(`/public/careers${query ? '?' + query : ''}`);
    },
    getBySlug: (slug: string) => apiRequest(`/public/careers/${slug}`),
    getDepartments: () => apiRequest('/public/careers/departments'),
  },

  // Applications
  applications: {
    submit: (formData: FormData) => apiRequest('/public/applications', {
      method: 'POST',
      headers: {}, // Let browser set Content-Type: multipart/form-data
      body: formData,
    }),
  },

  // Blogs
  blogs: {
    getAll: (params?: any) => {
      const query = new URLSearchParams(params).toString();
      return apiRequest(`/public/blogs${query ? '?' + query : ''}`);
    },
    getBySlug: (slug: string) => apiRequest(`/public/blogs/${slug}`),
    getCategories: () => apiRequest('/public/blogs/categories'),
    getTags: () => apiRequest('/public/blogs/tags'),
  },

  // Services
  services: {
    getAll: () => apiRequest('/public/services'),
    getBySlug: (slug: string) => apiRequest(`/public/services/${slug}`),
  },

  // Solutions
  solutions: {
    getAll: () => apiRequest('/public/solutions'),
    getBySlug: (slug: string) => apiRequest(`/public/solutions/${slug}`),
    getIndustries: () => apiRequest('/public/solutions/industries'),
  },

  // Gallery
  gallery: {
    getAll: (params?: any) => {
      const query = new URLSearchParams(params).toString();
      return apiRequest(`/public/gallery${query ? '?' + query : ''}`);
    },
    getCategories: () => apiRequest('/public/gallery/categories'),
  },

  // Clients
  clients: {
    getAll: () => apiRequest('/public/clients'),
    getTestimonials: () => apiRequest('/public/clients/testimonials'),
  },

  // Home
  home: {
    getContent: () => apiRequest('/public/home'),
  },

  // About
  about: {
    getContent: () => apiRequest('/public/about'),
  },

  // ADMIN ENDPOINTS
  admin: {
    auth: {
      login: (email: string, password: string) => apiRequest('/auth/login', {
        method: 'POST',
        body: { email, password },
      }),
      getMe: (token: string) => apiRequest('/auth/me', {
        headers: { Authorization: `Bearer ${token}` },
      }),
      updateProfile: (token: string, data: any) => apiRequest('/auth/profile', {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${token}` },
        body: data,
      }),
      changePassword: (token: string, data: any) => apiRequest('/auth/change-password', {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${token}` },
        body: data,
      }),
    },

    careers: {
      getAll: (token: string) => apiRequest('/admin/careers', {
        headers: { Authorization: `Bearer ${token}` },
      }),
      create: (token: string, data: any) => apiRequest('/admin/careers', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: data,
      }),
      update: (token: string, id: string, data: any) => apiRequest(`/admin/careers/${id}`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}` },
        body: data,
      }),
      delete: (token: string, id: string) => apiRequest(`/admin/careers/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      }),
      toggleStatus: (token: string, id: string) => apiRequest(`/admin/careers/${id}/toggle-status`, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${token}` },
      }),
    },

    applications: {
      getAll: (token: string) => apiRequest('/admin/applications', {
        headers: { Authorization: `Bearer ${token}` },
      }),
      getStats: (token: string) => apiRequest('/admin/applications/stats', {
        headers: { Authorization: `Bearer ${token}` },
      }),
      getById: (token: string, id: string) => apiRequest(`/admin/applications/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      }),
      updateStatus: (token: string, id: string, status: string) => apiRequest(`/admin/applications/${id}/status`, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${token}` },
        body: { status },
      }),
      delete: (token: string, id: string) => apiRequest(`/admin/applications/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      }),
    },

    blogs: {
      getAll: (token: string) => apiRequest('/admin/blogs', {
        headers: { Authorization: `Bearer ${token}` },
      }),
      create: (token: string, formData: FormData) => apiRequest('/admin/blogs', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      }),
      update: (token: string, id: string, formData: FormData) => apiRequest(`/admin/blogs/${id}`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      }),
      delete: (token: string, id: string) => apiRequest(`/admin/blogs/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      }),
      togglePublish: (token: string, id: string) => apiRequest(`/admin/blogs/${id}/toggle-publish`, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${token}` },
      }),
    },
  },
};

export default api;
```

---

## Step 2: Create Frontend Environment Configuration

Create file: `Frontend/.env.example`

```env
# API Configuration
VITE_API_URL=http://localhost:5000/api/v1

# For production, set:
# VITE_API_URL=https://api.valuekare.in/api/v1
```

---

## Step 3: Update Contact Form Component

Update `Frontend/src/pages/ContactPage.tsx` to use Backend API:

```typescript
import { api } from '../config/api';
import { useState } from 'react';
import { toast } from 'sonner';

export function ContactPage() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData(e.currentTarget);
      const data = Object.fromEntries(formData);

      await api.contact.submit(data);
      
      toast.success('Message sent successfully!');
      e.currentTarget.reset();
    } catch (error: any) {
      toast.error(error.message || 'Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  return (
    // ... your JSX
  );
}
```

---

## Step 4: Update Application Form Component

Update `Frontend/src/pages/CareersPage.tsx` to fetch and submit applications:

```typescript
import { api } from '../config/api';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

export function CareersPage() {
  const [careers, setCareers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCareers();
  }, []);

  const fetchCareers = async () => {
    try {
      const response = await api.careers.getAll({ limit: 50 });
      setCareers(response.data);
    } catch (error: any) {
      toast.error('Failed to load careers');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitApplication = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const formData = new FormData(e.currentTarget);
      await api.applications.submit(formData);
      
      toast.success('Application submitted successfully!');
      e.currentTarget.reset();
    } catch (error: any) {
      toast.error(error.message || 'Failed to submit application');
    }
  };

  return (
    // ... your JSX
  );
}
```

---

## Step 5: Update Blog Page Component

Update `Frontend/src/pages/BlogsPage.tsx` to fetch blogs from API:

```typescript
import { api } from '../config/api';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

export function BlogsPage() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const response = await api.blogs.getAll({ limit: 50 });
      setBlogs(response.data);
    } catch (error: any) {
      toast.error('Failed to load blogs');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {blogs.map((blog) => (
        <div key={blog._id} className="bg-white shadow-md rounded-lg p-6">
          <h3 className="text-xl font-semibold mb-2">{blog.title}</h3>
          <p className="text-muted-foreground text-sm mb-4">{blog.excerpt}</p>
          <button className="text-primary font-medium hover:underline">
            Read More →
          </button>
        </div>
      ))}
    </div>
  );
}
```

---

## Step 6: Backend Environment Setup

In `Backend/.env`:

```env
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/valuekare
JWT_SECRET=your-32-character-minimum-secret-key-here
ADMIN_EMAIL=admin@valuekare.in
ADMIN_PASSWORD=SecurePassword123!
FRONTEND_URL=https://valuekare.in
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
EMAIL_FROM=noreply@valuekare.in
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX=100
```

---

## Step 7: Frontend Environment Setup

In `Frontend/.env.production`:

```env
VITE_API_URL=https://api.valuekare.in/api/v1
```

In `Frontend/.env.development`:

```env
VITE_API_URL=http://localhost:5000/api/v1
```

---

## Step 8: Test Integration

### Local Testing (Development)

**Terminal 1 - Backend:**
```bash
cd Backend
npm run build
npm start
# Server running on http://localhost:5000
```

**Terminal 2 - Frontend:**
```bash
cd Frontend
npm run dev
# Frontend running on http://localhost:5173
```

### Test Checklist
- [ ] Contact form submits and backend receives it
- [ ] Confirmation email sent to user
- [ ] Admin notification email sent
- [ ] Career page loads jobs from API
- [ ] Blog page loads articles from API
- [ ] Application submission works with file upload
- [ ] No CORS errors in browser console
- [ ] Redirect works after successful submission

---

## Step 9: Production Deployment

### Deploy Backend (e.g., Railway)
```bash
cd Backend
npm install
npm run build
# Deploy dist/ folder to Railway
# Set environment variables in Railway dashboard
```

### Deploy Frontend (e.g., Vercel)
```bash
cd Frontend
npm install
npm run build
# Deploy dist/ folder to Vercel
# Set VITE_API_URL in Vercel environment variables
```

---

## Step 10: Verify Production Deployment

### Test URLs
```
Frontend: https://valuekare.in
Backend: https://api.valuekare.in
Health Check: https://api.valuekare.in/health
```

### Manual Tests
1. Visit frontend URL
2. Fill contact form → Check email received
3. Navigate to careers → Jobs should load
4. Navigate to blogs → Articles should load
5. Test application submission with file
6. Check admin dashboard can login

---

## Common Issues & Solutions

### Issue: CORS Error in Console
**Solution**: 
- Check `FRONTEND_URL` in Backend `.env`
- Ensure Backend CORS origin matches Frontend domain

### Issue: Applications not loading
**Solution**:
- Check Backend `/api/v1/public/careers` endpoint returns data
- Check Frontend is calling correct API endpoint
- Check browser network tab for 404/500 errors

### Issue: Email not sending
**Solution**:
- Check SMTP credentials in `.env`
- Enable "Less secure app access" for Gmail
- Check admin email is set correctly

### Issue: File upload fails
**Solution**:
- Check file size is under 10MB
- Check MIME type is allowed (PDF, Word, images)
- Check uploads/ directory exists on backend

---

## What's Next?

After integration is complete:
1. ✅ Run security audit
2. ✅ Performance testing
3. ✅ Load testing
4. ✅ Browser compatibility testing
5. ✅ SEO optimization
6. ✅ Analytics setup
7. ✅ Monitoring setup

Then you're ready for production! 🚀
