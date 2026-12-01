import { Mark } from "@tiptap/core";
import StarterKit from "@tiptap/starter-kit";
import { TextStyle, FontSize, LineHeight } from "@tiptap/extension-text-style";
import { alignableText } from "../textAlign";

const TextStyleWithWeight = TextStyle.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      fontWeight: {
        default: null,
        parseHTML: (element) => element.style.fontWeight || null,
        renderHTML: (attributes) =>
          attributes.fontWeight
            ? { style: `font-weight: ${attributes.fontWeight}` }
            : {},
      },
    };
  },
});

const Glitch = Mark.create({
  name: "glitch",
  addAttributes() {
    return {
      text: {
        default: "",
        parseHTML: (element) => element.getAttribute("data-glitch") ?? "",
        renderHTML: (attributes) => ({ "data-glitch": attributes.text }),
      },
    };
  },
  parseHTML() {
    return [{ tag: "span.glitch" }];
  },
  renderHTML({ HTMLAttributes }) {
    return ["span", { ...HTMLAttributes, class: "glitch" }, 0];
  },
});

export const aboutExtensions = [
  StarterKit,
  TextStyleWithWeight,
  FontSize,
  LineHeight.configure({ types: ["paragraph", "heading"] }),
  alignableText(["paragraph", "heading"]),
  Glitch,
];
