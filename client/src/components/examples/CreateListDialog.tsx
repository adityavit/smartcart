import { CreateListDialog } from "../CreateListDialog";

export default function CreateListDialogExample() {
  const handleCreateList = (name: string) => {
    console.log("Creating list:", name);
  };

  return (
    <div className="p-4">
      <CreateListDialog onCreateList={handleCreateList} />
    </div>
  );
}
