import { storage } from "./storage";

const defaultCategories = [
  "Dairy",
  "Produce",
  "Meat",
  "Pantry",
  "Household",
  "Beverages",
  "Frozen",
  "Bakery",
];

export async function seedDatabase() {
  console.log("Seeding database...");
  
  try {
    // Check if categories already exist
    const existingCategories = await storage.getCategories();
    
    if (existingCategories.length === 0) {
      console.log("Creating default categories...");
      for (const categoryName of defaultCategories) {
        await storage.createCategory({ name: categoryName });
      }
      console.log(`Created ${defaultCategories.length} default categories`);
    } else {
      console.log(`Database already has ${existingCategories.length} categories, skipping seed`);
    }
    
    console.log("Database seeding complete");
  } catch (error) {
    console.error("Error seeding database:", error);
    throw error;
  }
}
