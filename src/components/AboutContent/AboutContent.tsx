import type { CSSProperties, ReactNode } from "react";
import type { JSONContent } from "@tiptap/core";
import type { Mark, Node } from "@tiptap/pm/model";
import { renderToReactElement } from "@tiptap/static-renderer/pm/react";
import { aboutExtensions } from "@/components/Editors/AboutEditor/extensions";

type GlitchProps = { mark: Mark; node: Node; children?: ReactNode };

function getTextStyle(node: Node): CSSProperties {
  const textStyleMark = node.marks.find((mark) => mark.type.name === "textStyle");
  if (!textStyleMark) return undefined;

  const { fontSize, fontWeight } = textStyleMark.attrs;
  return { fontSize: fontSize ?? undefined, fontWeight: fontWeight ?? undefined };
}

function Glitch({ mark, node, children }: GlitchProps) {
  return (
    <span className="glitch" data-glitch={mark.attrs.text} style={getTextStyle(node)}>
      {children}
    </span>
  );
}

export default function AboutContent({ content }: { content: JSONContent }) {
  return renderToReactElement({
    content,
    extensions: aboutExtensions,
    options: { markMapping: { glitch: Glitch } },
  });
}
