import CodeBlock from "@tiptap/extension-code-block";
import TextAlign from "@tiptap/extension-text-align";
import StarterKit from "@tiptap/starter-kit";
import { codeHighlightPlugin } from "./codeHighlight";

export const CODE_LANGUAGES = [
  { id: "javascript", label: "JavaScript" },
  { id: "typescript", label: "TypeScript" },
  { id: "jsx", label: "JSX" },
  { id: "tsx", label: "TSX" },
  { id: "css", label: "CSS" },
  { id: "html", label: "HTML" },
  { id: "json", label: "JSON" },
  { id: "bash", label: "Bash" },
  { id: "python", label: "Python" },
  { id: "php", label: "PHP" },
  { id: "java", label: "Java" },
];

const ArticleStarterKit = StarterKit.configure({ heading: false, codeBlock: false });

const ArticleTextAlign = TextAlign.configure({
  types: ["paragraph"],
  alignments: ["left", "center", "right"],
});

const ArticleCodeBlock = CodeBlock.configure({ defaultLanguage: "javascript" });

const HighlightedCodeBlock = ArticleCodeBlock.extend({
  addProseMirrorPlugins() {
    return [...(this.parent?.() ?? []), codeHighlightPlugin];
  },
});

export const articleExtensions = [ArticleStarterKit, ArticleTextAlign, ArticleCodeBlock];

export const articleEditorExtensions = [
  ArticleStarterKit,
  ArticleTextAlign,
  HighlightedCodeBlock,
];
