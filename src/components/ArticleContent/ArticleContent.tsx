import type { JSONContent } from "@tiptap/core";
import type { Node } from "@tiptap/pm/model";
import { renderToReactElement } from "@tiptap/static-renderer/pm/react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import { articleExtensions } from "@/components/Editors/ArticleEditor/extensions";

const PLAIN_TEXT_LANGUAGE = "text";

const CODE_BLOCK_STYLE = { fontSize: ".9rem", lineHeight: "1.7" };

const CODE_TAG_PROPS = {
  style: { lineHeight: "inherit", fontSize: "inherit" },
};

function CodeBlock({ node }: { node: Node }) {
  const language = node.attrs.language || PLAIN_TEXT_LANGUAGE;

  return (
    <SyntaxHighlighter
      language={language}
      style={vscDarkPlus}
      showLineNumbers={false}
      customStyle={CODE_BLOCK_STYLE}
      codeTagProps={CODE_TAG_PROPS}
    >
      {node.textContent}
    </SyntaxHighlighter>
  );
}

export default function ArticleContent({ content }: { content: JSONContent }) {
  return renderToReactElement({
    content,
    extensions: articleExtensions,
    options: { nodeMapping: { codeBlock: CodeBlock } },
  });
}
