import {
  DndContext,
  closestCenter,
} from "@dnd-kit/core";

import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";

import SortableBlock from "./SortableBlock";

function Canvas({ blocks, setBlocks }) {
  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (!over) return;

    if (active.id !== over.id) {
      const oldIndex = blocks.findIndex(
        (item) => item.id === active.id
      );

      const newIndex = blocks.findIndex(
        (item) => item.id === over.id
      );

      setBlocks(arrayMove(blocks, oldIndex, newIndex));
    }
  };

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="mb-0">
          <i className="bi bi-grid me-2"></i>
          Canvas
        </h4>
        <span className="badge bg-secondary">
          {blocks.length} {blocks.length === 1 ? "Block" : "Blocks"}
        </span>
      </div>

      {blocks.length === 0 && (
        <div className="text-center py-5">
          <div className="mb-4">
            <i className="bi bi-inbox fs-1 text-muted"></i>
          </div>
          <h5 className="text-muted mb-3">No blocks added yet</h5>
          <p className="text-muted small">
            Start by adding blocks from the sidebar to build your content
          </p>
        </div>
      )}

      <DndContext
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={blocks.map((b) => b.id)}
          strategy={verticalListSortingStrategy}
        >
          {blocks.map((block) => (
            <SortableBlock
              key={block.id}
              block={block}
              blocks={blocks}
              setBlocks={setBlocks}
            />
          ))}
        </SortableContext>
      </DndContext>
    </>
  );
}

export default Canvas;