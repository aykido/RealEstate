import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertPropertySchema, insertCategorySchema } from "@shared/schema";
import { z } from "zod";

// Admin panel middleware
const adminAuth = (req: any, res: any, next: any) => {
  // Check for admin session from localStorage simulation
  const adminHeader = req.headers['x-admin-session'];
  if (adminHeader === 'admin-logged-in') {
    next();
  } else {
    res.status(401).json({ error: 'Admin access required' });
  }
};

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Property routes
  app.get('/api/properties', async (req, res) => {
    try {
      const {
        userId,
        status,
        propertyType,
        listingType,
        city,
        featured,
        limit,
        offset,
        search,
      } = req.query;

      const filters = {
        userId: userId as string,
        status: status as string,
        propertyType: propertyType as string,
        listingType: listingType as string,
        city: city as string,
        featured: featured ? featured === 'true' : undefined,
        limit: limit ? parseInt(limit as string) : undefined,
        offset: offset ? parseInt(offset as string) : undefined,
        search: search as string,
      };

      const result = await storage.getProperties(filters);
      res.json(result);
    } catch (error) {
      console.error("Error fetching properties:", error);
      res.status(500).json({ message: "Failed to fetch properties" });
    }
  });

  app.get('/api/properties/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const property = await storage.getProperty(id);
      
      if (!property) {
        return res.status(404).json({ message: "Property not found" });
      }

      // Increment view count
      await storage.incrementPropertyViews(id);
      
      res.json(property);
    } catch (error) {
      console.error("Error fetching property:", error);
      res.status(500).json({ message: "Failed to fetch property" });
    }
  });

  app.post('/api/properties', adminAuth, async (req: any, res) => {
    try {
      // Admin panel - use admin user ID
      const userId = "16872731"; // Admin user ID
      const propertyData = insertPropertySchema.parse({
        ...req.body,
        userId,
      });

      const property = await storage.createProperty(propertyData);
      res.status(201).json(property);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      console.error("Error creating property:", error);
      res.status(500).json({ message: "Failed to create property" });
    }
  });

  app.put('/api/properties/:id', adminAuth, async (req: any, res) => {
    try {
      const id = parseInt(req.params.id);
      
      const existingProperty = await storage.getProperty(id);
      if (!existingProperty) {
        return res.status(404).json({ message: "Property not found" });
      }

      const { images, ...propertyData } = req.body;
      const cleanPropertyData = insertPropertySchema.partial().parse(propertyData);
      
      // Update property
      const property = await storage.updateProperty(id, cleanPropertyData);
      
      // Handle images if provided
      if (images && Array.isArray(images)) {
        await storage.updatePropertyImages(id, images);
      }
      
      // Return updated property with images
      const updatedPropertyWithImages = await storage.getProperty(id);
      res.json(updatedPropertyWithImages);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      console.error("Error updating property:", error);
      res.status(500).json({ message: "Failed to update property" });
    }
  });

  app.delete('/api/properties/:id', adminAuth, async (req: any, res) => {
    try {
      const id = parseInt(req.params.id);
      
      const existingProperty = await storage.getProperty(id);
      if (!existingProperty) {
        return res.status(404).json({ message: "Property not found" });
      }

      await storage.deleteProperty(id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting property:", error);
      res.status(500).json({ message: "Failed to delete property" });
    }
  });

  // Admin panel - property status and featured toggle
  app.patch('/api/properties/:id/status', adminAuth, async (req: any, res) => {
    try {
      const id = parseInt(req.params.id);
      
      const { status } = req.body;
      if (!['pending', 'active', 'inactive', 'sold', 'rented'].includes(status)) {
        return res.status(400).json({ message: "Invalid status" });
      }

      const property = await storage.updateProperty(id, { status });
      res.json(property);
    } catch (error) {
      console.error("Error updating property status:", error);
      res.status(500).json({ message: "Failed to update property status" });
    }
  });

  // Admin panel - toggle featured status
  app.patch('/api/properties/:id/featured', adminAuth, async (req: any, res) => {
    try {
      const id = parseInt(req.params.id);
      
      const existingProperty = await storage.getProperty(id);
      if (!existingProperty) {
        return res.status(404).json({ message: "Property not found" });
      }

      const property = await storage.updateProperty(id, { 
        featured: !existingProperty.featured 
      });
      res.json(property);
    } catch (error) {
      console.error("Error toggling featured status:", error);
      res.status(500).json({ message: "Failed to toggle featured status" });
    }
  });

  // Categories routes
  app.get('/api/categories', async (req, res) => {
    try {
      const categories = await storage.getCategories();
      res.json(categories);
    } catch (error) {
      console.error("Error fetching categories:", error);
      res.status(500).json({ message: "Failed to fetch categories" });
    }
  });

  app.post('/api/categories', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (user?.role !== 'admin') {
        return res.status(403).json({ message: "Admin access required" });
      }

      const categoryData = insertCategorySchema.parse(req.body);
      const category = await storage.createCategory(categoryData);
      res.status(201).json(category);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      console.error("Error creating category:", error);
      res.status(500).json({ message: "Failed to create category" });
    }
  });

  // User management routes (admin only)
  app.get('/api/users', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (user?.role !== 'admin') {
        return res.status(403).json({ message: "Admin access required" });
      }

      const { role, isActive, limit, offset } = req.query;
      const filters = {
        role: role as string,
        isActive: isActive ? isActive === 'true' : undefined,
        limit: limit ? parseInt(limit as string) : undefined,
        offset: offset ? parseInt(offset as string) : undefined,
      };

      const result = await storage.getUsers(filters);
      res.json(result);
    } catch (error) {
      console.error("Error fetching users:", error);
      res.status(500).json({ message: "Failed to fetch users" });
    }
  });

  app.patch('/api/users/:id/role', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (user?.role !== 'admin') {
        return res.status(403).json({ message: "Admin access required" });
      }

      const { role } = req.body;
      if (!['user', 'seller', 'admin'].includes(role)) {
        return res.status(400).json({ message: "Invalid role" });
      }

      const updatedUser = await storage.updateUserRole(req.params.id, role);
      res.json(updatedUser);
    } catch (error) {
      console.error("Error updating user role:", error);
      res.status(500).json({ message: "Failed to update user role" });
    }
  });

  app.patch('/api/users/:id/toggle-status', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (user?.role !== 'admin') {
        return res.status(403).json({ message: "Admin access required" });
      }

      const updatedUser = await storage.toggleUserStatus(req.params.id);
      res.json(updatedUser);
    } catch (error) {
      console.error("Error toggling user status:", error);
      res.status(500).json({ message: "Failed to toggle user status" });
    }
  });

  // Favorites routes
  app.get('/api/favorites', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const favorites = await storage.getUserFavorites(userId);
      res.json(favorites);
    } catch (error) {
      console.error("Error fetching favorites:", error);
      res.status(500).json({ message: "Failed to fetch favorites" });
    }
  });

  app.post('/api/favorites/:propertyId', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const propertyId = parseInt(req.params.propertyId);
      
      const favorite = await storage.addToFavorites(userId, propertyId);
      res.status(201).json(favorite);
    } catch (error) {
      console.error("Error adding to favorites:", error);
      res.status(500).json({ message: "Failed to add to favorites" });
    }
  });

  app.delete('/api/favorites/:propertyId', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const propertyId = parseInt(req.params.propertyId);
      
      await storage.removeFromFavorites(userId, propertyId);
      res.status(204).send();
    } catch (error) {
      console.error("Error removing from favorites:", error);
      res.status(500).json({ message: "Failed to remove from favorites" });
    }
  });

  // Dashboard stats (admin only)
  app.get('/api/dashboard/stats', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (user?.role !== 'admin') {
        return res.status(403).json({ message: "Admin access required" });
      }

      const stats = await storage.getDashboardStats();
      res.json(stats);
    } catch (error) {
      console.error("Error fetching dashboard stats:", error);
      res.status(500).json({ message: "Failed to fetch dashboard stats" });
    }
  });

  // Recent activity
  app.get('/api/activity', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (user?.role !== 'admin') {
        return res.status(403).json({ message: "Admin access required" });
      }

      const limit = req.query.limit ? parseInt(req.query.limit as string) : 10;
      const activities = await storage.getRecentActivity(limit);
      res.json(activities);
    } catch (error) {
      console.error("Error fetching activities:", error);
      res.status(500).json({ message: "Failed to fetch activities" });
    }
  });

  // Contact form endpoint with rate limiting
  const contactAttempts = new Map<string, { count: number; lastAttempt: number }>();
  
  app.post('/api/contact', async (req, res) => {
    try {
      const { name, phone, email, message, propertyId } = req.body;
      
      if (!name || !phone || !email || !message) {
        return res.status(400).json({ message: "Tüm alanlar zorunludur" });
      }

      // Rate limiting - IP based spam protection
      const clientIP = req.ip || req.connection.remoteAddress || 'unknown';
      const now = Date.now();
      const attempt = contactAttempts.get(clientIP);
      
      if (attempt) {
        // Block more than 3 attempts in 5 minutes
        if (attempt.count >= 3 && (now - attempt.lastAttempt) < 5 * 60 * 1000) {
          return res.status(429).json({ 
            message: "Çok fazla istek gönderdiniz. 5 dakika sonra tekrar deneyin." 
          });
        }
        
        // Reset counter if 5 minutes passed
        if ((now - attempt.lastAttempt) >= 5 * 60 * 1000) {
          attempt.count = 1;
          attempt.lastAttempt = now;
        } else {
          attempt.count++;
          attempt.lastAttempt = now;
        }
      } else {
        contactAttempts.set(clientIP, { count: 1, lastAttempt: now });
      }

      // Log contact attempt for admin tracking
      await storage.logActivity({
        userId: null,
        action: 'İletişim formu gönderildi',
        entityType: 'contact',
        entityId: propertyId || 'general',
        details: {
          name,
          phone: phone.slice(0, 3) + '***' + phone.slice(-2),
          email: email.split('@')[0].slice(0, 2) + '***@' + email.split('@')[1],
          message: message.slice(0, 50) + '...',
          ip: clientIP,
          propertyTitle: propertyId ? 'Property ID: ' + propertyId : 'Genel İletişim'
        }
      });

      // Save contact message to database for admin review
      console.log('İletişim Formu - Yeni Mesaj:', {
        tarih: new Date().toLocaleString('tr-TR'),
        ad: name,
        telefon: phone,
        email: email,
        mesaj: message,
        ilanId: propertyId,
        ip: clientIP
      });

      res.json({ 
        message: "Mesajınız başarıyla alındı. ayserbozalan@gmail.com adresinden en kısa sürede dönüş yapacağız.",
        success: true 
      });

    } catch (error) {
      console.error("Contact form error:", error);
      res.status(500).json({ message: "Mesaj gönderilirken bir hata oluştu" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
