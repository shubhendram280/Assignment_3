import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import BlockRenderer from "./BlockRenderer";

function SortableBlock({ block, blocks, setBlocks }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({
    id: block.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const getBlockIcon = (type) => {
    switch (type) {
      case "header":
        return "bi-type-h1";
      case "text":
        return "bi-text-paragraph";
      case "image":
        return "bi-image";
      case "markdown":
        return "bi-markdown";
      default:
        return "bi-box";
    }
  };

  const getBlockLabel = (type) => {
    switch (type) {
      case "header":
        return "Header";
      case "text":
        return "Text";
      case "image":
        return "Image";
      case "markdown":
        return "Markdown";
      default:
        return "Block";
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="card mb-3 shadow-sm border-0"
    >
      <div className="card-body p-4">
        <div
          {...attributes}
          {...listeners}
          className="d-flex align-items-center gap-2 mb-3 pb-3 border-bottom"
          style={{
            cursor: "grab",
          }}
        >
          <i className="bi bi-grip-vertical text-muted fs-5"></i>
          <span className="badge bg-light text-dark border">
            <i className={`bi ${getBlockIcon(block.type)} me-1`}></i>
            {getBlockLabel(block.type)}
          </span>
          <span className="small text-muted ms-auto">
            Drag to reorder
          </span>
        </div>

        <BlockRenderer
          block={block}
          blocks={blocks}
          setBlocks={setBlocks}
        />
      </div>
    </div>
  );
}

export default SortableBlock;