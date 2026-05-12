import { Search, SlidersHorizontal, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function SearchBar({
  placeholder = "Buscar...",
  value,
  onChange,
  onFilter,
  addLabel,
  onAdd,
}) {
  return (
    <div className="flex flex-col sm:flex-row gap-2 mb-5">
      <div className="relative flex-1">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint pointer-events-none"
        />
        <Input
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className="pl-9 h-11"
        />
      </div>
      <div className="flex gap-2">
        {onFilter && (
          <Button variant="outline" size="lg" onClick={onFilter}>
            <SlidersHorizontal size={14} />
            Filtro
          </Button>
        )}
        {addLabel && (
          <Button variant="primary" size="lg" onClick={onAdd}>
            <Plus size={16} />
            {addLabel}
          </Button>
        )}
      </div>
    </div>
  );
}
