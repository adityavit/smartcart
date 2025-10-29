import { db } from "./db";
import { 
  categories, 
  items, 
  shoppingLists, 
  listItems,
  type Category,
  type InsertCategory,
  type Item,
  type InsertItem,
  type ShoppingList,
  type InsertShoppingList,
  type ListItem,
  type InsertListItem,
  type ItemWithCategory,
  type ListItemWithDetails,
  type ShoppingListWithItems,
} from "@shared/schema";
import { eq, desc, and, sql } from "drizzle-orm";

export interface IStorage {
  // Categories
  getCategories(): Promise<Category[]>;
  getCategoryById(id: string): Promise<Category | undefined>;
  getCategoryByName(name: string): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;
  deleteCategory(id: string): Promise<void>;

  // Items
  getItems(): Promise<ItemWithCategory[]>;
  getItemById(id: string): Promise<ItemWithCategory | undefined>;
  createItem(item: InsertItem): Promise<Item>;
  updateItem(id: string, updates: Partial<Item>): Promise<Item | undefined>;
  deleteItem(id: string): Promise<void>;
  recordPurchase(itemId: string): Promise<void>;

  // Shopping Lists
  getShoppingLists(): Promise<ShoppingList[]>;
  getShoppingListById(id: string): Promise<ShoppingListWithItems | undefined>;
  getShoppingListByShareToken(token: string): Promise<ShoppingListWithItems | undefined>;
  createShoppingList(list: InsertShoppingList): Promise<ShoppingList>;
  updateShoppingList(id: string, updates: Partial<ShoppingList>): Promise<ShoppingList | undefined>;
  deleteShoppingList(id: string): Promise<void>;

  // List Items
  addItemToList(listItem: InsertListItem): Promise<ListItem>;
  removeItemFromList(listId: string, itemId: string): Promise<void>;
  toggleListItemChecked(listId: string, itemId: string): Promise<ListItem | undefined>;
  getItemLists(itemId: string): Promise<string[]>;
  clearCompletedItems(listId: string): Promise<void>;
}

export class DbStorage implements IStorage {
  // Categories
  async getCategories(): Promise<Category[]> {
    return await db.select().from(categories).orderBy(categories.name);
  }

  async getCategoryById(id: string): Promise<Category | undefined> {
    const [category] = await db.select().from(categories).where(eq(categories.id, id));
    return category;
  }

  async getCategoryByName(name: string): Promise<Category | undefined> {
    const [category] = await db.select().from(categories).where(eq(categories.name, name));
    return category;
  }

  async createCategory(category: InsertCategory): Promise<Category> {
    const [newCategory] = await db.insert(categories).values(category).returning();
    return newCategory;
  }

  async deleteCategory(id: string): Promise<void> {
    await db.delete(categories).where(eq(categories.id, id));
  }

  // Items
  async getItems(): Promise<ItemWithCategory[]> {
    const result = await db
      .select()
      .from(items)
      .leftJoin(categories, eq(items.categoryId, categories.id))
      .orderBy(desc(items.createdAt));

    return result.map((row: any) => ({
      ...row.items,
      category: row.categories!,
    }));
  }

  async getItemById(id: string): Promise<ItemWithCategory | undefined> {
    const [result] = await db
      .select()
      .from(items)
      .leftJoin(categories, eq(items.categoryId, categories.id))
      .where(eq(items.id, id));

    if (!result) return undefined;

    return {
      ...result.items,
      category: result.categories!,
    };
  }

  async createItem(item: InsertItem): Promise<Item> {
    const [newItem] = await db.insert(items).values(item).returning();
    return newItem;
  }

  async updateItem(id: string, updates: Partial<Item>): Promise<Item | undefined> {
    const [updated] = await db
      .update(items)
      .set(updates)
      .where(eq(items.id, id))
      .returning();
    return updated;
  }

  async deleteItem(id: string): Promise<void> {
    await db.delete(items).where(eq(items.id, id));
  }

  async recordPurchase(itemId: string): Promise<void> {
    await db
      .update(items)
      .set({
        lastPurchased: new Date(),
        purchaseCount: sql`${items.purchaseCount} + 1`,
      })
      .where(eq(items.id, itemId));
  }

  // Shopping Lists
  async getShoppingLists(): Promise<ShoppingList[]> {
    return await db.select().from(shoppingLists).orderBy(desc(shoppingLists.createdAt));
  }

  async getShoppingListById(id: string): Promise<ShoppingListWithItems | undefined> {
    const [list] = await db.select().from(shoppingLists).where(eq(shoppingLists.id, id));
    if (!list) return undefined;

    const itemsResult = await db
      .select()
      .from(listItems)
      .leftJoin(items, eq(listItems.itemId, items.id))
      .leftJoin(categories, eq(items.categoryId, categories.id))
      .where(eq(listItems.listId, id))
      .orderBy(listItems.addedAt);

    const listItemsWithDetails: ListItemWithDetails[] = itemsResult.map((row: any) => ({
      ...row.list_items,
      item: {
        ...row.items!,
        category: row.categories!,
      },
    }));

    return {
      ...list,
      items: listItemsWithDetails,
    };
  }

  async getShoppingListByShareToken(token: string): Promise<ShoppingListWithItems | undefined> {
    const [list] = await db.select().from(shoppingLists).where(eq(shoppingLists.shareToken, token));
    if (!list) return undefined;

    return this.getShoppingListById(list.id);
  }

  async createShoppingList(list: InsertShoppingList): Promise<ShoppingList> {
    const [newList] = await db.insert(shoppingLists).values(list).returning();
    return newList;
  }

  async updateShoppingList(id: string, updates: Partial<ShoppingList>): Promise<ShoppingList | undefined> {
    const [updated] = await db
      .update(shoppingLists)
      .set(updates)
      .where(eq(shoppingLists.id, id))
      .returning();
    return updated;
  }

  async deleteShoppingList(id: string): Promise<void> {
    await db.delete(shoppingLists).where(eq(shoppingLists.id, id));
  }

  // List Items
  async addItemToList(listItem: InsertListItem): Promise<ListItem> {
    const [newListItem] = await db.insert(listItems).values(listItem).returning();
    return newListItem;
  }

  async removeItemFromList(listId: string, itemId: string): Promise<void> {
    await db.delete(listItems).where(
      and(
        eq(listItems.listId, listId),
        eq(listItems.itemId, itemId)
      )
    );
  }

  async toggleListItemChecked(listId: string, itemId: string): Promise<ListItem | undefined> {
    const [current] = await db
      .select()
      .from(listItems)
      .where(
        and(
          eq(listItems.listId, listId),
          eq(listItems.itemId, itemId)
        )
      );

    if (!current) return undefined;

    const [updated] = await db
      .update(listItems)
      .set({ checked: !current.checked })
      .where(eq(listItems.id, current.id))
      .returning();

    return updated;
  }

  async getItemLists(itemId: string): Promise<string[]> {
    const result = await db
      .select({ listId: listItems.listId })
      .from(listItems)
      .where(eq(listItems.itemId, itemId));

    return result.map((r: any) => r.listId);
  }

  async clearCompletedItems(listId: string): Promise<void> {
    await db.delete(listItems).where(
      and(
        eq(listItems.listId, listId),
        eq(listItems.checked, true)
      )
    );
  }
}

export const storage = new DbStorage();
