import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, boolean, unique } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const categories = pgTable("categories", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull().unique(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const items = pgTable("items", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  categoryId: varchar("category_id").notNull().references(() => categories.id, { onDelete: "cascade" }),
  lastPurchased: timestamp("last_purchased"),
  purchaseCount: integer("purchase_count").notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const shoppingLists = pgTable("shopping_lists", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  shareToken: varchar("share_token").notNull().unique().default(sql`gen_random_uuid()`),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const listItems = pgTable("list_items", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  listId: varchar("list_id").notNull().references(() => shoppingLists.id, { onDelete: "cascade" }),
  itemId: varchar("item_id").notNull().references(() => items.id, { onDelete: "cascade" }),
  checked: boolean("checked").notNull().default(false),
  addedAt: timestamp("added_at").notNull().defaultNow(),
}, (table) => ({
  uniqueListItem: unique().on(table.listId, table.itemId),
}));

// Insert schemas
export const insertCategorySchema = createInsertSchema(categories).omit({
  id: true,
  createdAt: true,
});

export const insertItemSchema = createInsertSchema(items).omit({
  id: true,
  createdAt: true,
  purchaseCount: true,
  lastPurchased: true,
});

export const insertShoppingListSchema = createInsertSchema(shoppingLists).omit({
  id: true,
  shareToken: true,
  createdAt: true,
});

export const insertListItemSchema = createInsertSchema(listItems).omit({
  id: true,
  addedAt: true,
  checked: true,
});

// Types
export type Category = typeof categories.$inferSelect;
export type InsertCategory = z.infer<typeof insertCategorySchema>;

export type Item = typeof items.$inferSelect;
export type InsertItem = z.infer<typeof insertItemSchema>;

export type ShoppingList = typeof shoppingLists.$inferSelect;
export type InsertShoppingList = z.infer<typeof insertShoppingListSchema>;

export type ListItem = typeof listItems.$inferSelect;
export type InsertListItem = z.infer<typeof insertListItemSchema>;

// Extended types for frontend use
export type ItemWithCategory = Item & { category: Category };
export type ListItemWithDetails = ListItem & { item: ItemWithCategory };
export type ShoppingListWithItems = ShoppingList & { items: ListItemWithDetails[] };
