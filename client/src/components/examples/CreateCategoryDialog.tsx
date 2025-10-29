import { CreateCategoryDialog } from "../CreateCategoryDialog";

export default function CreateCategoryDialogExample() {
  const handleCreateCategory = (name: string) => {
    console.log("Creating category:", name);
  };

  return (
    <div className="p-4">
      <CreateCategoryDialog onCreateCategory={handleCreateCategory} />
    </div>
  );
}
