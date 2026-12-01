import CodeBlock from "@tiptap/extension-code-block";
import StarterKit from "@tiptap/starter-kit";
import { alignableText } from "../textAlign";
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

const ArticleTextAlign = alignableText(["paragraph"]);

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
