import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertCategorySchema, 
  insertItemSchema, 
  insertShoppingListSchema, 
  insertListItemSchema 
} from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // ========== Categories ==========
  
  app.get("/api/categories", async (req, res) => {
    try {
      const categories = await storage.getCategories();
      res.json(categories);
    } catch (error) {
      console.error("Error fetching categories:", error);
      res.status(500).json({ error: "Failed to fetch categories" });
    }
  });

  app.post("/api/categories", async (req, res) => {
    try {
      const data = insertCategorySchema.parse(req.body);
      
      // Check if category already exists
      const existing = await storage.getCategoryByName(data.name);
      if (existing) {
        return res.status(400).json({ error: "Category already exists" });
      }
      
      const category = await storage.createCategory(data);
      res.status(201).json(category);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      console.error("Error creating category:", error);
      res.status(500).json({ error: "Failed to create category" });
    }
  });

  app.delete("/api/categories/:id", async (req, res) => {
    try {
      await storage.deleteCategory(req.params.id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting category:", error);
      res.status(500).json({ error: "Failed to delete category" });
    }
  });

  // ========== Items ==========
  
  app.get("/api/items", async (req, res) => {
    try {
      const items = await storage.getItems();
      res.json(items);
    } catch (error) {
      console.error("Error fetching items:", error);
      res.status(500).json({ error: "Failed to fetch items" });
    }
  });

  app.get("/api/items/:id", async (req, res) => {
    try {
      const item = await storage.getItemById(req.params.id);
      if (!item) {
        return res.status(404).json({ error: "Item not found" });
      }
      res.json(item);
    } catch (error) {
      console.error("Error fetching item:", error);
      res.status(500).json({ error: "Failed to fetch item" });
    }
  });

  app.post("/api/items", async (req, res) => {
    try {
      const data = insertItemSchema.parse(req.body);
      const item = await storage.createItem(data);
      res.status(201).json(item);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      console.error("Error creating item:", error);
      res.status(500).json({ error: "Failed to create item" });
    }
  });

  app.put("/api/items/:id", async (req, res) => {
    try {
      const updates = req.body;
      const item = await storage.updateItem(req.params.id, updates);
      if (!item) {
        return res.status(404).json({ error: "Item not found" });
      }
      res.json(item);
    } catch (error) {
      console.error("Error updating item:", error);
      res.status(500).json({ error: "Failed to update item" });
    }
  });

  app.delete("/api/items/:id", async (req, res) => {
    try {
      await storage.deleteItem(req.params.id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting item:", error);
      res.status(500).json({ error: "Failed to delete item" });
    }
  });

  app.post("/api/items/:id/purchase", async (req, res) => {
    try {
      await storage.recordPurchase(req.params.id);
      res.status(204).send();
    } catch (error) {
      console.error("Error recording purchase:", error);
      res.status(500).json({ error: "Failed to record purchase" });
    }
  });

  // ========== Shopping Lists ==========
  
  app.get("/api/shopping-lists", async (req, res) => {
    try {
      const lists = await storage.getShoppingLists();
      res.json(lists);
    } catch (error) {
      console.error("Error fetching shopping lists:", error);
      res.status(500).json({ error: "Failed to fetch shopping lists" });
    }
  });

  app.get("/api/shopping-lists/:id", async (req, res) => {
    try {
      const list = await storage.getShoppingListById(req.params.id);
      if (!list) {
        return res.status(404).json({ error: "Shopping list not found" });
      }
      res.json(list);
    } catch (error) {
      console.error("Error fetching shopping list:", error);
      res.status(500).json({ error: "Failed to fetch shopping list" });
    }
  });

  app.get("/api/shopping-lists/share/:token", async (req, res) => {
    try {
      const list = await storage.getShoppingListByShareToken(req.params.token);
      if (!list) {
        return res.status(404).json({ error: "Shopping list not found" });
      }
      res.json(list);
    } catch (error) {
      console.error("Error fetching shared list:", error);
      res.status(500).json({ error: "Failed to fetch shared list" });
    }
  });

  app.post("/api/shopping-lists", async (req, res) => {
    try {
      const data = insertShoppingListSchema.parse(req.body);
      const list = await storage.createShoppingList(data);
      res.status(201).json(list);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      console.error("Error creating shopping list:", error);
      res.status(500).json({ error: "Failed to create shopping list" });
    }
  });

  app.put("/api/shopping-lists/:id", async (req, res) => {
    try {
      const updates = req.body;
      const list = await storage.updateShoppingList(req.params.id, updates);
      if (!list) {
        return res.status(404).json({ error: "Shopping list not found" });
      }
      res.json(list);
    } catch (error) {
      console.error("Error updating shopping list:", error);
      res.status(500).json({ error: "Failed to update shopping list" });
    }
  });

  app.delete("/api/shopping-lists/:id", async (req, res) => {
    try {
      await storage.deleteShoppingList(req.params.id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting shopping list:", error);
      res.status(500).json({ error: "Failed to delete shopping list" });
    }
  });

  // ========== List Items ==========
  
  app.post("/api/shopping-lists/:listId/items", async (req, res) => {
    try {
      const data = insertListItemSchema.parse({
        listId: req.params.listId,
        itemId: req.body.itemId,
      });
      const listItem = await storage.addItemToList(data);
      res.status(201).json(listItem);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      // Handle unique constraint violation (item already in list)
      if ((error as any).code === '23505') {
        return res.status(400).json({ error: "Item already in this list" });
      }
      console.error("Error adding item to list:", error);
      res.status(500).json({ error: "Failed to add item to list" });
    }
  });

  app.delete("/api/shopping-lists/:listId/items/:itemId", async (req, res) => {
    try {
      await storage.removeItemFromList(req.params.listId, req.params.itemId);
      res.status(204).send();
    } catch (error) {
      console.error("Error removing item from list:", error);
      res.status(500).json({ error: "Failed to remove item from list" });
    }
  });

  app.put("/api/shopping-lists/:listId/items/:itemId/toggle", async (req, res) => {
    try {
      const listItem = await storage.toggleListItemChecked(req.params.listId, req.params.itemId);
      if (!listItem) {
        return res.status(404).json({ error: "List item not found" });
      }
      
      // If item was checked (purchased), record the purchase
      if (listItem.checked) {
        await storage.recordPurchase(req.params.itemId);
      }
      
      res.json(listItem);
    } catch (error) {
      console.error("Error toggling list item:", error);
      res.status(500).json({ error: "Failed to toggle list item" });
    }
  });

  app.delete("/api/shopping-lists/:listId/clear-completed", async (req, res) => {
    try {
      await storage.clearCompletedItems(req.params.listId);
      res.status(204).send();
    } catch (error) {
      console.error("Error clearing completed items:", error);
      res.status(500).json({ error: "Failed to clear completed items" });
    }
  });

  app.get("/api/items/:itemId/lists", async (req, res) => {
    try {
      const listIds = await storage.getItemLists(req.params.itemId);
      res.json(listIds);
    } catch (error) {
      console.error("Error fetching item lists:", error);
      res.status(500).json({ error: "Failed to fetch item lists" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
