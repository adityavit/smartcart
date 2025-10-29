import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface List {
  id: string;
  name: string;
}

interface ListSelectorProps {
  lists: List[];
  selectedListId: string;
  onSelectList: (listId: string) => void;
}

export function ListSelector({ lists, selectedListId, onSelectList }: ListSelectorProps) {
  return (
    <Select value={selectedListId} onValueChange={onSelectList}>
      <SelectTrigger className="w-64" data-testid="select-shopping-list">
        <SelectValue placeholder="Select a list" />
      </SelectTrigger>
      <SelectContent>
        {lists.map((list) => (
          <SelectItem key={list.id} value={list.id}>
            {list.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
