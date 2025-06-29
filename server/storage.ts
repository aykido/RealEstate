import {
  users,
  properties,
  categories,
  propertyImages,
  favorites,
  activityLogs,
  type User,
  type UpsertUser,
  type Property,
  type InsertProperty,
  type Category,
  type InsertCategory,
  type PropertyImage,
  type InsertPropertyImage,
  type Favorite,
  type InsertFavorite,
  type ActivityLog,
  type InsertActivityLog,
  type PropertyWithDetails,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, asc, and, or, like, count, sql, inArray } from "drizzle-orm";

export interface IStorage {
  // User operations (mandatory for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Property operations
  getProperties(filters?: {
    userId?: string;
    status?: string;
    propertyType?: string;
    listingType?: string;
    city?: string;
    featured?: boolean;
    limit?: number;
    offset?: number;
    search?: string;
  }): Promise<{ properties: PropertyWithDetails[]; total: number }>;
  getProperty(id: number): Promise<PropertyWithDetails | undefined>;
  createProperty(property: InsertProperty): Promise<Property>;
  updateProperty(id: number, property: Partial<InsertProperty>): Promise<Property>;
  updatePropertyImages(propertyId: number, images: any[]): Promise<void>;
  deleteProperty(id: number): Promise<void>;
  incrementPropertyViews(id: number): Promise<void>;
  
  // Category operations
  getCategories(): Promise<Category[]>;
  createCategory(category: InsertCategory): Promise<Category>;
  
  // User management operations
  getUsers(filters?: {
    role?: string;
    isActive?: boolean;
    limit?: number;
    offset?: number;
  }): Promise<{ users: User[]; total: number }>;
  updateUserRole(id: string, role: string): Promise<User>;
  toggleUserStatus(id: string): Promise<User>;
  
  // Favorites operations
  addToFavorites(userId: string, propertyId: number): Promise<Favorite>;
  removeFromFavorites(userId: string, propertyId: number): Promise<void>;
  getUserFavorites(userId: string): Promise<PropertyWithDetails[]>;
  
  // Activity logs
  logActivity(activity: InsertActivityLog): Promise<ActivityLog>;
  getRecentActivity(limit?: number): Promise<ActivityLog[]>;
  
  // Dashboard stats
  getDashboardStats(): Promise<{
    totalProperties: number;
    activeUsers: number;
    pendingProperties: number;
    monthlyRevenue: number;
    recentActivities: ActivityLog[];
  }>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Property operations
  async getProperties(filters: {
    userId?: string;
    status?: string;
    propertyType?: string;
    listingType?: string;
    city?: string;
    featured?: boolean;
    limit?: number;
    offset?: number;
    search?: string;
  } = {}): Promise<{ properties: PropertyWithDetails[]; total: number }> {
    const {
      userId,
      status,
      propertyType,
      listingType,
      city,
      featured,
      limit = 20,
      offset = 0,
      search,
    } = filters;

    const conditions = [];
    if (userId) conditions.push(eq(properties.userId, userId));
    if (status) conditions.push(eq(properties.status, status));
    if (propertyType) conditions.push(eq(properties.propertyType, propertyType));
    if (listingType) conditions.push(eq(properties.listingType, listingType));
    if (city) conditions.push(eq(properties.city, city));
    if (featured !== undefined) conditions.push(eq(properties.featured, featured));
    if (search) {
      conditions.push(
        or(
          like(properties.title, `%${search}%`),
          like(properties.description, `%${search}%`),
          like(properties.address, `%${search}%`)
        )
      );
    }

    let propertiesData;
    if (conditions.length > 0) {
      propertiesData = await db
        .select({
          property: properties,
          user: users,
          category: categories,
        })
        .from(properties)
        .leftJoin(users, eq(properties.userId, users.id))
        .leftJoin(categories, eq(properties.categoryId, categories.id))
        .where(and(...conditions))
        .orderBy(desc(properties.createdAt))
        .limit(limit)
        .offset(offset);
    } else {
      propertiesData = await db
        .select({
          property: properties,
          user: users,
          category: categories,
        })
        .from(properties)
        .leftJoin(users, eq(properties.userId, users.id))
        .leftJoin(categories, eq(properties.categoryId, categories.id))
        .orderBy(desc(properties.createdAt))
        .limit(limit)
        .offset(offset);
    }

    // Get images for each property
    const propertyIds = propertiesData.map(p => p.property.id);
    let images: any[] = [];
    if (propertyIds.length > 0) {
      for (const id of propertyIds) {
        const propertyImages_ = await db.select().from(propertyImages).where(eq(propertyImages.propertyId, id));
        images.push(...propertyImages_);
      }
    }

    // Get total count
    const [{ count: total }] = await db
      .select({ count: count() })
      .from(properties)
      .where(conditions.length > 0 ? and(...conditions) : undefined);

    const result: PropertyWithDetails[] = propertiesData.map(item => ({
      ...item.property,
      user: item.user!,
      category: item.category,
      images: images.filter(img => img.propertyId === item.property.id),
    }));

    return { properties: result, total };
  }

  async getProperty(id: number): Promise<PropertyWithDetails | undefined> {
    const [propertyData] = await db
      .select({
        property: properties,
        user: users,
        category: categories,
      })
      .from(properties)
      .leftJoin(users, eq(properties.userId, users.id))
      .leftJoin(categories, eq(properties.categoryId, categories.id))
      .where(eq(properties.id, id));

    if (!propertyData) return undefined;

    const images = await db
      .select()
      .from(propertyImages)
      .where(eq(propertyImages.propertyId, id))
      .orderBy(asc(propertyImages.sortOrder));

    return {
      ...propertyData.property,
      user: propertyData.user!,
      category: propertyData.category,
      images,
    };
  }

  async createProperty(property: InsertProperty): Promise<Property> {
    const [newProperty] = await db.insert(properties).values(property).returning();
    
    await this.logActivity({
      userId: property.userId,
      action: "created",
      entityType: "property",
      entityId: newProperty.id.toString(),
      details: { title: newProperty.title },
    });

    return newProperty;
  }

  async updateProperty(id: number, property: Partial<InsertProperty>): Promise<Property> {
    const [updatedProperty] = await db
      .update(properties)
      .set({ ...property, updatedAt: new Date() })
      .where(eq(properties.id, id))
      .returning();

    await this.logActivity({
      userId: property.userId,
      action: "updated",
      entityType: "property",
      entityId: id.toString(),
      details: { title: updatedProperty.title },
    });

    return updatedProperty;
  }

  async updatePropertyImages(propertyId: number, images: any[]): Promise<void> {
    // Delete existing images
    await db.delete(propertyImages).where(eq(propertyImages.propertyId, propertyId));
    
    // Insert new images
    if (images.length > 0) {
      const imageData = images.map((image, index) => ({
        propertyId,
        imageUrl: typeof image === 'string' ? image : image.imageUrl || image.url,
        caption: typeof image === 'object' ? image.caption || null : null,
        isPrimary: index === 0,
        sortOrder: index + 1,
      }));
      
      await db.insert(propertyImages).values(imageData);
    }
  }

  async deleteProperty(id: number): Promise<void> {
    const [property] = await db.select().from(properties).where(eq(properties.id, id));
    
    await db.delete(properties).where(eq(properties.id, id));
    
    if (property) {
      await this.logActivity({
        userId: property.userId,
        action: "deleted",
        entityType: "property",
        entityId: id.toString(),
        details: { title: property.title },
      });
    }
  }

  async incrementPropertyViews(id: number): Promise<void> {
    await db
      .update(properties)
      .set({ views: sql`${properties.views} + 1` })
      .where(eq(properties.id, id));
  }

  // Category operations
  async getCategories(): Promise<Category[]> {
    return await db.select().from(categories).orderBy(asc(categories.priority), asc(categories.name));
  }

  async createCategory(category: InsertCategory): Promise<Category> {
    const [newCategory] = await db.insert(categories).values(category).returning();
    return newCategory;
  }

  // User management operations
  async getUsers(filters: {
    role?: string;
    isActive?: boolean;
    limit?: number;
    offset?: number;
  } = {}): Promise<{ users: User[]; total: number }> {
    const { role, isActive, limit = 20, offset = 0 } = filters;

    const conditions = [];
    if (role) conditions.push(eq(users.role, role));
    if (isActive !== undefined) conditions.push(eq(users.isActive, isActive));

    let usersData;
    if (conditions.length > 0) {
      usersData = await db
        .select()
        .from(users)
        .where(and(...conditions))
        .orderBy(desc(users.createdAt))
        .limit(limit)
        .offset(offset);
    } else {
      usersData = await db
        .select()
        .from(users)
        .orderBy(desc(users.createdAt))
        .limit(limit)
        .offset(offset);
    }

    const [{ count: total }] = await db
      .select({ count: count() })
      .from(users)
      .where(conditions.length > 0 ? and(...conditions) : undefined);

    return { users: usersData, total };
  }

  async updateUserRole(id: string, role: string): Promise<User> {
    const [updatedUser] = await db
      .update(users)
      .set({ role, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();

    await this.logActivity({
      action: "updated",
      entityType: "user",
      entityId: id,
      details: { role },
    });

    return updatedUser;
  }

  async toggleUserStatus(id: string): Promise<User> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    
    const [updatedUser] = await db
      .update(users)
      .set({ isActive: !user.isActive, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();

    await this.logActivity({
      action: "updated",
      entityType: "user",
      entityId: id,
      details: { status: updatedUser.isActive ? "activated" : "deactivated" },
    });

    return updatedUser;
  }

  // Favorites operations
  async addToFavorites(userId: string, propertyId: number): Promise<Favorite> {
    const [favorite] = await db
      .insert(favorites)
      .values({ userId, propertyId })
      .returning();
    return favorite;
  }

  async removeFromFavorites(userId: string, propertyId: number): Promise<void> {
    await db
      .delete(favorites)
      .where(and(eq(favorites.userId, userId), eq(favorites.propertyId, propertyId)));
  }

  async getUserFavorites(userId: string): Promise<PropertyWithDetails[]> {
    const favoriteProperties = await db
      .select({
        property: properties,
        user: users,
        category: categories,
      })
      .from(favorites)
      .leftJoin(properties, eq(favorites.propertyId, properties.id))
      .leftJoin(users, eq(properties.userId, users.id))
      .leftJoin(categories, eq(properties.categoryId, categories.id))
      .where(eq(favorites.userId, userId));

    const propertyIds = favoriteProperties.map(fp => fp.property!.id);
    const images = propertyIds.length > 0
      ? await db.select().from(propertyImages).where(sql`${propertyImages.propertyId} = ANY(${propertyIds})`)
      : [];

    return favoriteProperties.map(item => ({
      ...item.property!,
      user: item.user!,
      category: item.category,
      images: images.filter(img => img.propertyId === item.property!.id),
    }));
  }

  // Activity logs
  async logActivity(activity: InsertActivityLog): Promise<ActivityLog> {
    const [newActivity] = await db.insert(activityLogs).values(activity).returning();
    return newActivity;
  }

  async getRecentActivity(limit = 10): Promise<ActivityLog[]> {
    return await db
      .select()
      .from(activityLogs)
      .orderBy(desc(activityLogs.createdAt))
      .limit(limit);
  }

  // Dashboard stats
  async getDashboardStats(): Promise<{
    totalProperties: number;
    activeUsers: number;
    pendingProperties: number;
    monthlyRevenue: number;
    recentActivities: ActivityLog[];
  }> {
    const [totalPropertiesResult] = await db
      .select({ count: count() })
      .from(properties);

    const [activeUsersResult] = await db
      .select({ count: count() })
      .from(users)
      .where(eq(users.isActive, true));

    const [pendingPropertiesResult] = await db
      .select({ count: count() })
      .from(properties)
      .where(eq(properties.status, "pending"));

    const recentActivities = await this.getRecentActivity(5);

    return {
      totalProperties: totalPropertiesResult.count,
      activeUsers: activeUsersResult.count,
      pendingProperties: pendingPropertiesResult.count,
      monthlyRevenue: 45230, // This would be calculated from actual transactions
      recentActivities,
    };
  }
}

export const storage = new DatabaseStorage();
