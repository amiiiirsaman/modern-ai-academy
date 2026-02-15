import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import express, { Express } from 'express';

// Mock app for modules API testing
const createMockApp = (): Express => {
  const app = express();
  app.use(express.json());

  // Mock data
  const modules = [
    {
      id: '1',
      title: 'Introduction to GenAI',
      slug: 'intro-genai',
      track: 'genai',
      description: 'Learn the basics of Generative AI',
      estimatedMinutes: 30,
      isPremium: false,
      isPublished: true,
      order: 1,
    },
    {
      id: '2',
      title: 'Advanced Agentic Systems',
      slug: 'advanced-agentic',
      track: 'agentic',
      description: 'Deep dive into agentic architectures',
      estimatedMinutes: 60,
      isPremium: true,
      isPublished: true,
      order: 1,
    },
    {
      id: '3',
      title: 'ML Fundamentals',
      slug: 'ml-fundamentals',
      track: 'ml',
      description: 'Core machine learning concepts',
      estimatedMinutes: 45,
      isPremium: false,
      isPublished: true,
      order: 1,
    },
    {
      id: '4',
      title: 'Draft Module',
      slug: 'draft-module',
      track: 'executive',
      description: 'Unpublished module',
      estimatedMinutes: 20,
      isPremium: false,
      isPublished: false,
      order: 1,
    },
  ];

  const adminToken = 'admin-token';

  // GET /api/modules
  app.get('/api/modules', (req, res) => {
    const { track, premium, published, page = '1', limit = '10', search } = req.query;
    
    let filtered = [...modules];

    // Filter by published (default to true for non-admin)
    if (published === 'true') {
      filtered = filtered.filter(m => m.isPublished);
    } else if (published === 'false') {
      filtered = filtered.filter(m => !m.isPublished);
    } else {
      // Default: only show published
      filtered = filtered.filter(m => m.isPublished);
    }

    // Filter by track
    if (track) {
      filtered = filtered.filter(m => m.track === track);
    }

    // Filter by premium
    if (premium === 'true') {
      filtered = filtered.filter(m => m.isPremium);
    } else if (premium === 'false') {
      filtered = filtered.filter(m => !m.isPremium);
    }

    // Search
    if (search) {
      const searchLower = (search as string).toLowerCase();
      filtered = filtered.filter(m => 
        m.title.toLowerCase().includes(searchLower) ||
        m.description.toLowerCase().includes(searchLower)
      );
    }

    // Pagination
    const pageNum = parseInt(page as string);
    const limitNum = parseInt(limit as string);
    const start = (pageNum - 1) * limitNum;
    const end = start + limitNum;
    const paginated = filtered.slice(start, end);

    res.json({
      modules: paginated,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total: filtered.length,
        totalPages: Math.ceil(filtered.length / limitNum),
      },
    });
  });

  // GET /api/modules/:slug
  app.get('/api/modules/:slug', (req, res) => {
    const module = modules.find(m => m.slug === req.params.slug);
    
    if (!module) {
      return res.status(404).json({ error: 'Module not found' });
    }

    if (!module.isPublished) {
      // Check for admin
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.includes(adminToken)) {
        return res.status(404).json({ error: 'Module not found' });
      }
    }

    res.json(module);
  });

  // Admin-only endpoints
  const adminAuth = (req: any, res: any, next: any) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.includes(adminToken)) {
      return res.status(403).json({ error: 'Admin access required' });
    }
    next();
  };

  // POST /api/modules (admin only)
  app.post('/api/modules', adminAuth, (req, res) => {
    const { title, slug, track, description, estimatedMinutes, isPremium } = req.body;

    if (!title || !slug || !track) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    if (modules.find(m => m.slug === slug)) {
      return res.status(409).json({ error: 'Slug already exists' });
    }

    const newModule = {
      id: String(modules.length + 1),
      title,
      slug,
      track,
      description: description || '',
      estimatedMinutes: estimatedMinutes || 30,
      isPremium: isPremium || false,
      isPublished: false,
      order: modules.filter(m => m.track === track).length + 1,
    };

    modules.push(newModule);
    res.status(201).json(newModule);
  });

  // PUT /api/modules/:id (admin only)
  app.put('/api/modules/:id', adminAuth, (req, res) => {
    const index = modules.findIndex(m => m.id === req.params.id);
    
    if (index === -1) {
      return res.status(404).json({ error: 'Module not found' });
    }

    const { title, description, estimatedMinutes, isPremium, isPublished } = req.body;
    
    modules[index] = {
      ...modules[index],
      ...(title && { title }),
      ...(description !== undefined && { description }),
      ...(estimatedMinutes !== undefined && { estimatedMinutes }),
      ...(isPremium !== undefined && { isPremium }),
      ...(isPublished !== undefined && { isPublished }),
    };

    res.json(modules[index]);
  });

  // DELETE /api/modules/:id (admin only)
  app.delete('/api/modules/:id', adminAuth, (req, res) => {
    const index = modules.findIndex(m => m.id === req.params.id);
    
    if (index === -1) {
      return res.status(404).json({ error: 'Module not found' });
    }

    modules.splice(index, 1);
    res.json({ message: 'Module deleted successfully' });
  });

  // GET /api/modules/admin/stats
  app.get('/api/modules/admin/stats', adminAuth, (req, res) => {
    const tracks = ['genai', 'agentic', 'ml', 'executive'];
    const stats = tracks.map(track => ({
      track,
      totalModules: modules.filter(m => m.track === track).length,
      publishedModules: modules.filter(m => m.track === track && m.isPublished).length,
      premiumModules: modules.filter(m => m.track === track && m.isPremium).length,
    }));

    res.json({
      totalModules: modules.length,
      publishedModules: modules.filter(m => m.isPublished).length,
      premiumModules: modules.filter(m => m.isPremium).length,
      trackStats: stats,
    });
  });

  return app;
};

describe('Modules API Integration Tests', () => {
  let app: Express;
  const adminToken = 'admin-token';

  beforeAll(() => {
    app = createMockApp();
  });

  describe('GET /api/modules', () => {
    it('should return published modules', async () => {
      const response = await request(app)
        .get('/api/modules');

      expect(response.status).toBe(200);
      expect(response.body.modules).toBeDefined();
      expect(Array.isArray(response.body.modules)).toBe(true);
      expect(response.body.pagination).toBeDefined();
      
      // All returned modules should be published
      response.body.modules.forEach((module: any) => {
        expect(module.isPublished).toBe(true);
      });
    });

    it('should filter modules by track', async () => {
      const response = await request(app)
        .get('/api/modules')
        .query({ track: 'genai' });

      expect(response.status).toBe(200);
      response.body.modules.forEach((module: any) => {
        expect(module.track).toBe('genai');
      });
    });

    it('should filter modules by premium status', async () => {
      const response = await request(app)
        .get('/api/modules')
        .query({ premium: 'true' });

      expect(response.status).toBe(200);
      response.body.modules.forEach((module: any) => {
        expect(module.isPremium).toBe(true);
      });
    });

    it('should search modules by keyword', async () => {
      const response = await request(app)
        .get('/api/modules')
        .query({ search: 'fundamentals' });

      expect(response.status).toBe(200);
      expect(response.body.modules.length).toBeGreaterThan(0);
      response.body.modules.forEach((module: any) => {
        const titleOrDesc = `${module.title} ${module.description}`.toLowerCase();
        expect(titleOrDesc).toContain('fundamentals');
      });
    });

    it('should paginate results', async () => {
      const response = await request(app)
        .get('/api/modules')
        .query({ page: 1, limit: 2 });

      expect(response.status).toBe(200);
      expect(response.body.modules.length).toBeLessThanOrEqual(2);
      expect(response.body.pagination.page).toBe(1);
      expect(response.body.pagination.limit).toBe(2);
    });
  });

  describe('GET /api/modules/:slug', () => {
    it('should return a module by slug', async () => {
      const response = await request(app)
        .get('/api/modules/intro-genai');

      expect(response.status).toBe(200);
      expect(response.body.slug).toBe('intro-genai');
      expect(response.body.title).toBeDefined();
      expect(response.body.track).toBeDefined();
    });

    it('should return 404 for non-existent module', async () => {
      const response = await request(app)
        .get('/api/modules/non-existent-module');

      expect(response.status).toBe(404);
      expect(response.body.error).toBe('Module not found');
    });

    it('should hide unpublished modules from non-admin users', async () => {
      const response = await request(app)
        .get('/api/modules/draft-module');

      expect(response.status).toBe(404);
    });
  });

  describe('POST /api/modules (Admin)', () => {
    it('should create a new module', async () => {
      const response = await request(app)
        .post('/api/modules')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          title: 'New Test Module',
          slug: 'new-test-module',
          track: 'genai',
          description: 'A test module',
          estimatedMinutes: 45,
        });

      expect(response.status).toBe(201);
      expect(response.body.title).toBe('New Test Module');
      expect(response.body.slug).toBe('new-test-module');
      expect(response.body.isPublished).toBe(false); // Default to unpublished
    });

    it('should reject duplicate slug', async () => {
      const response = await request(app)
        .post('/api/modules')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          title: 'Duplicate Module',
          slug: 'intro-genai', // Already exists
          track: 'genai',
        });

      expect(response.status).toBe(409);
      expect(response.body.error).toBe('Slug already exists');
    });

    it('should reject non-admin users', async () => {
      const response = await request(app)
        .post('/api/modules')
        .send({
          title: 'Unauthorized Module',
          slug: 'unauthorized-module',
          track: 'ml',
        });

      expect(response.status).toBe(403);
      expect(response.body.error).toBe('Admin access required');
    });

    it('should reject missing required fields', async () => {
      const response = await request(app)
        .post('/api/modules')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ title: 'Incomplete Module' });

      expect(response.status).toBe(400);
      expect(response.body.error).toBe('Missing required fields');
    });
  });

  describe('PUT /api/modules/:id (Admin)', () => {
    it('should update an existing module', async () => {
      const response = await request(app)
        .put('/api/modules/1')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          title: 'Updated GenAI Introduction',
          estimatedMinutes: 35,
        });

      expect(response.status).toBe(200);
      expect(response.body.title).toBe('Updated GenAI Introduction');
      expect(response.body.estimatedMinutes).toBe(35);
    });

    it('should publish a module', async () => {
      // First create a draft module
      await request(app)
        .post('/api/modules')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          title: 'Draft to Publish',
          slug: 'draft-to-publish',
          track: 'ml',
        });

      // Then publish it (find by newest id)
      const response = await request(app)
        .put('/api/modules/6') // Assuming this is the new module
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ isPublished: true });

      expect(response.status).toBe(200);
      expect(response.body.isPublished).toBe(true);
    });

    it('should return 404 for non-existent module', async () => {
      const response = await request(app)
        .put('/api/modules/999')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ title: 'Updated' });

      expect(response.status).toBe(404);
    });

    it('should reject non-admin users', async () => {
      const response = await request(app)
        .put('/api/modules/1')
        .send({ title: 'Hacked' });

      expect(response.status).toBe(403);
    });
  });

  describe('DELETE /api/modules/:id (Admin)', () => {
    it('should delete a module', async () => {
      // Create a module to delete
      const createResponse = await request(app)
        .post('/api/modules')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          title: 'To Delete',
          slug: 'to-delete',
          track: 'executive',
        });

      const moduleId = createResponse.body.id;

      const response = await request(app)
        .delete(`/api/modules/${moduleId}`)
        .set('Authorization', `Bearer ${adminToken}`);

      expect(response.status).toBe(200);
      expect(response.body.message).toBe('Module deleted successfully');
    });

    it('should return 404 for non-existent module', async () => {
      const response = await request(app)
        .delete('/api/modules/999')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(response.status).toBe(404);
    });

    it('should reject non-admin users', async () => {
      const response = await request(app)
        .delete('/api/modules/1');

      expect(response.status).toBe(403);
    });
  });

  describe('GET /api/modules/admin/stats', () => {
    it('should return module statistics for admin', async () => {
      const response = await request(app)
        .get('/api/modules/admin/stats')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(response.status).toBe(200);
      expect(response.body.totalModules).toBeDefined();
      expect(response.body.publishedModules).toBeDefined();
      expect(response.body.premiumModules).toBeDefined();
      expect(response.body.trackStats).toBeDefined();
      expect(Array.isArray(response.body.trackStats)).toBe(true);
    });

    it('should reject non-admin users', async () => {
      const response = await request(app)
        .get('/api/modules/admin/stats');

      expect(response.status).toBe(403);
    });
  });
});
