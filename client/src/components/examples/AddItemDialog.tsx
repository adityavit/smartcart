import { AddItemDialog } from "../AddItemDialog";

export default function AddItemDialogExample() {
  const handleAdd = (name: string, category: string) => {
    console.log("Adding item:", name, category);
  };

  return (
    <div className="p-4">
      <AddItemDialog onAdd={handleAdd} />
    </div>
  );
}
