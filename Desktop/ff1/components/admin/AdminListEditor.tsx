"use client";
import { Plus, Trash2, GripVertical } from "lucide-react";
import { Reorder, useDragControls } from "framer-motion";

interface AdminListEditorProps<T> {
  label: string;
  description?: string;
  items: T[];
  onAdd: () => void;
  onRemove: (index: number) => void;
  onReorder?: (newItems: T[]) => void;
  renderItem: (item: T, index: number) => React.ReactNode;
  addButtonLabel?: string;
  // Optional key extractor if items don't have an 'id' or 'label'
  keyExtractor?: (item: T, index: number) => string;
}

export function AdminListEditor<T>({
  label,
  description,
  items,
  onAdd,
  onRemove,
  onReorder,
  renderItem,
  addButtonLabel = "Add Item",
  keyExtractor
}: AdminListEditorProps<T>) {
  return (
    <div className="bg-white border border-[var(--color-platinum)] rounded-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-[0.65rem] font-bold tracking-[0.2em] uppercase text-[var(--color-obsidian)]">{label}</h3>
          {description && <p className="text-xs text-[var(--color-platinum-600)] mt-1">{description}</p>}
        </div>
        <button 
          onClick={onAdd}
          className="flex items-center gap-2 text-[10px] font-bold tracking-widest uppercase text-[var(--color-blush)] hover:text-[var(--color-blush-light)] transition-colors"
        >
          <Plus size={14} /> {addButtonLabel}
        </button>
      </div>

      <div className="flex flex-col gap-4">
        {onReorder ? (
          <Reorder.Group axis="y" values={items} onReorder={onReorder} className="flex flex-col gap-4">
            {items.map((item, index) => {
              const key = keyExtractor ? keyExtractor(item, index) : ((item as any).id || (item as any).label || index).toString();
              return (
                <Reorder.Item 
                  key={key} 
                  value={item}
                  className="flex gap-4 p-4 border border-[var(--color-platinum)] rounded-sm group relative bg-white transition-shadow hover:shadow-sm"
                >
                  <div className="flex flex-col gap-1 items-center justify-center opacity-30 group-hover:opacity-100 transition-opacity cursor-grab mt-1 shrink-0">
                    <GripVertical size={16} className="text-[var(--color-platinum-600)]" />
                  </div>
                  
                  <div className="flex-grow min-w-0">
                    {renderItem(item, index)}
                  </div>

                  <button 
                    onClick={() => onRemove(index)}
                    className="p-2 text-[var(--color-platinum-400)] hover:text-red-500 transition-colors h-fit self-start shrink-0"
                    title="Remove"
                  >
                    <Trash2 size={16} />
                  </button>
                </Reorder.Item>
              );
            })}
          </Reorder.Group>
        ) : (
          <div className="flex flex-col gap-4">
            {items.map((item, index) => (
              <div key={index} className="flex gap-4 p-4 border border-[var(--color-platinum)] rounded-sm group relative bg-white transition-shadow hover:shadow-sm">
                <div className="flex flex-col gap-1 items-center justify-center opacity-10 mt-1 shrink-0">
                  <GripVertical size={16} className="text-[var(--color-platinum-600)]" />
                </div>
                
                <div className="flex-grow min-w-0">
                  {renderItem(item, index)}
                </div>

                <button 
                  onClick={() => onRemove(index)}
                  className="p-2 text-[var(--color-platinum-400)] hover:text-red-500 transition-colors h-fit self-start shrink-0"
                  title="Remove"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        )}

        {items.length === 0 && (
          <div className="py-8 text-center border-2 border-dashed border-[var(--color-platinum)] rounded-sm">
            <p className="text-xs text-[var(--color-platinum-600)] italic">No items added yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
