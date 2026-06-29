import { v4 as uuid } from "uuid";
import ReactMarkdown from "react-markdown";

function MarkdownBlock({ block, blocks, setBlocks }) {
  const updateMarkdown = (e) => {
    const updated = blocks.map((item) =>
      item.id === block.id
        ? { ...item, content: e.target.value }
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
        <i className="bi bi-markdown text-info fs-5"></i>
        <h5 className="mb-0">Markdown Block</h5>
      </div>

      <div className="mb-3">
        <label className="form-label small text-muted">Markdown Content</label>
        <textarea
          className="form-control"
          rows={5}
          value={block.content}
          onChange={updateMarkdown}
          placeholder="Write Markdown..."
        />
      </div>

      <div className="mb-3 p-3 bg-white rounded border">
        <label className="form-label small text-muted mb-2">Live Preview</label>
        <ReactMarkdown>
          {block.content || "### Markdown Preview"}
        </ReactMarkdown>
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

export default MarkdownBlock;