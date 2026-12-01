import TextAlign from "@tiptap/extension-text-align";

export const DEFAULT_ALIGNMENT = "left";

export const alignableText = (types: string[]) =>
  TextAlign.configure({ types, alignments: ["left", "center", "right"] });
