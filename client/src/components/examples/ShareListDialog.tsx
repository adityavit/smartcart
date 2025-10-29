import { ShareListDialog } from "../ShareListDialog";

export default function ShareListDialogExample() {
  return (
    <div className="p-4">
      <ShareListDialog 
        listName="Costco"
        shareLink="https://example.com/shared/abc123"
      />
    </div>
  );
}
