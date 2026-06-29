import { v4 as uuid } from "uuid";

function HeaderBlock({ block, blocks, setBlocks }) {
  const updateText = (e) => {
    const updated = blocks.map((item) =>
      item.id === block.id
        ? { ...item, content: e.target.value }
        : item
    );
    setBlocks(updated);
  };

  const updateLevel = (e) => {
    const updated = blocks.map((item) =>
      item.id === block.id
        ? { ...item, level: e.target.value }
        : item
    );
    setBlocks(updated);
  };

  const deleteBlock = () => {
    setBlocks(blocks.filter((item) => item.id !== block.id));
  };

  const duplicateBlock = () => {
    const copy = {
      ...block,
      id: uuid(),
    };
    setBlocks([...blocks, copy]);
  };

  const Tag = block.level || "h1";

  return (
    <div>
      <div className="d-flex align-items-center gap-2 mb-3">
        <i className="bi bi-type-h1 text-primary fs-5"></i>
        <h5 className="mb-0">Header Block</h5>
      </div>

      <div className="mb-3">
        <label className="form-label small text-muted">Heading Text</label>
        <input
          type="text"
          className="form-control"
          value={block.content}
          onChange={updateText}
          placeholder="Enter heading..."
        />
      </div>

      <div className="mb-3">
        <label className="form-label small text-muted">Heading Level</label>
        <select
          className="form-select"
          value={block.level}
          onChange={updateLevel}
        >
          <option value="h1">H1 - Main Heading</option>
          <option value="h2">H2 - Subheading</option>
          <option value="h3">H3 - Minor Heading</option>
        </select>
      </div>

      <div className="mb-3 p-3 bg-white rounded border">
        <label className="form-label small text-muted mb-2">Preview</label>
        <Tag className="mb-0">{block.content || "Heading Preview"}</Tag>
      </div>

      <div className="d-flex gap-2">
        <button
          className="btn btn-danger btn-sm"
          onClick={deleteBlock}
        >
          <i className="bi bi-trash me-1"></i>
          Delete
        </button>

        <button
          className="btn btn-outline-secondary btn-sm"
          onClick={duplicateBlock}
        >
          <i className="bi bi-copy me-1"></i>
          Duplicate
        </button>
      </div>
    </div>
  );
}

export default HeaderBlock;