import HeaderBlock from "./HeaderBlock";
import TextBlock from "./TextBlock";
import ImageBlock from "./ImageBlock";
import MarkdownBlock from "./MarkdownBlock";

function BlockRenderer({ block, blocks, setBlocks }) {
  switch (block.type) {
    case "header":
      return (
        <HeaderBlock
          block={block}
          blocks={blocks}
          setBlocks={setBlocks}
        />
      );

    case "text":
      return (
        <TextBlock
          block={block}
          blocks={blocks}
          setBlocks={setBlocks}
        />
      );

    case "image":
      return (
        <ImageBlock
          block={block}
          blocks={blocks}
          setBlocks={setBlocks}
        />
      );

    case "markdown":
      return (
        <MarkdownBlock
          block={block}
          blocks={blocks}
          setBlocks={setBlocks}
        />
      );

    default:
      return null;
  }
}

export default BlockRenderer;