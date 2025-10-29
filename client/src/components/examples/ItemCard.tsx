import { ItemCard } from "../ItemCard";

export default function ItemCardExample() {
  return (
    <div className="p-4 max-w-sm">
      <ItemCard
        name="Milk"
        category="Dairy"
        frequency="Weekly"
        lastPurchased="2 days ago"
        inList={false}
        onAddToList={() => console.log("Add to list")}
        onEdit={() => console.log("Edit")}
        onDelete={() => console.log("Delete")}
      />
    </div>
  );
}
