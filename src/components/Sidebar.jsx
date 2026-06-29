import { v4 as uuid } from "uuid";

function Sidebar({ blocks, setBlocks }) {
  const addBlock = (type) => {
    let newBlock = {
      id: uuid(),
      type,
    };

    if (type === "header") {
      newBlock.content = "Heading";
      newBlock.level = "h1";
    }

    if (type === "text") {
      newBlock.content = "";
    }

    if (type === "image") {
      newBlock.url = "";
    }

    if (type === "markdown") {
      newBlock.content = "";
    }

    setBlocks([...blocks, newBlock]);
  };

  const blockTypes = [
    { type: "header", label: "Header", icon: "bi-type-h1", color: "primary" },
    { type: "text", label: "Text", icon: "bi-text-paragraph", color: "success" },
    { type: "image", label: "Image", icon: "bi-image", color: "warning" },
    { type: "markdown", label: "Markdown", icon: "bi-markdown", color: "info" },
  ];

  return (
    <>
      <h4 className="mb-4">
        <i className="bi bi-plus-circle me-2"></i>
        Add Blocks
      </h4>

      <div className="d-grid gap-3">
        {blockTypes.map((block) => (
          <button
            key={block.type}
            className={`btn btn-${block.color} d-flex align-items-center justify-content-center gap-2 py-3`}
            onClick={() => addBlock(block.type)}
          >
            <i className={`bi ${block.icon} fs-5`}></i>
            <span>{block.label}</span>
          </button>
        ))}
      </div>

      <div className="mt-4 pt-4 border-top border-secondary">
        <p className="small text-muted mb-2">
          <i className="bi bi-info-circle me-1"></i>
          Total Blocks: {blocks.length}
        </p>
      </div>
    </>
  );
}

export default Sidebar;