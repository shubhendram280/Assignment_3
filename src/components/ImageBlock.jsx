import { v4 as uuid } from "uuid";

function ImageBlock({ block, blocks, setBlocks }) {
  const updateUrl = (e) => {
    const updated = blocks.map((item) =>
      item.id === block.id
        ? { ...item, url: e.target.value }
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

  return (
    <div>
      <div className="d-flex align-items-center gap-2 mb-3">
        <i className="bi bi-image text-warning fs-5"></i>
        <h5 className="mb-0">Image Block</h5>
      </div>

      <div className="mb-3">
        <label className="form-label small text-muted">Image URL</label>
        <input
          type="text"
          className="form-control"
          value={block.url || ""}
          onChange={updateUrl}
          placeholder="Enter image URL..."
        />
      </div>

      {block.url && (
        <div className="mb-3 p-3 bg-white rounded border">
          <label className="form-label small text-muted mb-2">Preview</label>
          <img
            src={block.url}
            alt="Preview"
            className="img-fluid rounded"
            style={{ maxHeight: "300px", objectFit: "cover" }}
            onError={(e) => {
              e.target.style.display = "none";
            }}
          />
        </div>
      )}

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

export default ImageBlock;