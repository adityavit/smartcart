import { ListSelector } from "../ListSelector";
import { useState } from "react";

export default function ListSelectorExample() {
  const [selectedId, setSelectedId] = useState("1");
  
  const lists = [
    { id: "1", name: "Costco" },
    { id: "2", name: "Safeway" },
    { id: "3", name: "Weekly Groceries" },
  ];

  return (
    <div className="p-4">
      <ListSelector
        lists={lists}
        selectedListId={selectedId}
        onSelectList={setSelectedId}
      />
    </div>
  );
}
