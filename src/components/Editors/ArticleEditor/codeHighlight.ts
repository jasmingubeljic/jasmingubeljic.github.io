import type { Node as ProseMirrorNode } from "@tiptap/pm/model";
import { Plugin, PluginKey } from "@tiptap/pm/state";
import { Decoration, DecorationSet } from "@tiptap/pm/view";
import type { ElementContent } from "hast";
import { refractor } from "refractor/core";
import bash from "refractor/bash";
import css from "refractor/css";
import java from "refractor/java";
import javascript from "refractor/javascript";
import javascriptExtras from "refractor/js-extras";
import json from "refractor/json";
import jsx from "refractor/jsx";
import markup from "refractor/markup";
import php from "refractor/php";
import python from "refractor/python";
import tsx from "refractor/tsx";
import typescript from "refractor/typescript";

const GRAMMARS = [
  markup,
  css,
  javascript,
  javascriptExtras,
  typescript,
  jsx,
  tsx,
  json,
  bash,
  python,
  php,
  java,
];

GRAMMARS.forEach((grammar) => refractor.register(grammar));

const TOKEN_STYLES: Record<string, string> = {
  "doctype.doctype-tag": "color: #569CD6",
  "doctype.name": "color: #9cdcfe",
  "comment": "color: #6a9955",
  "prolog": "color: #6a9955",
  "punctuation": "color: #d4d4d4",
  "property": "color: #9cdcfe",
  "tag": "color: #569cd6",
  "boolean": "color: #569cd6",
  "number": "color: #b5cea8",
  "constant": "color: #9cdcfe",
  "symbol": "color: #b5cea8",
  "inserted": "color: #b5cea8",
  "unit": "color: #b5cea8",
  "selector": "color: #d7ba7d",
  "attr-name": "color: #9cdcfe",
  "string": "color: #ce9178",
  "char": "color: #ce9178",
  "builtin": "color: #ce9178",
  "deleted": "color: #ce9178",
  "operator": "color: #d4d4d4",
  "entity": "color: #569cd6",
  "operator.arrow": "color: #569CD6",
  "atrule": "color: #ce9178",
  "atrule.rule": "color: #c586c0",
  "atrule.url": "color: #9cdcfe",
  "atrule.url.function": "color: #dcdcaa",
  "atrule.url.punctuation": "color: #d4d4d4",
  "keyword": "color: #569CD6",
  "keyword.module": "color: #c586c0",
  "keyword.control-flow": "color: #c586c0",
  "function": "color: #dcdcaa",
  "function.maybe-class-name": "color: #dcdcaa",
  "regex": "color: #d16969",
  "important": "color: #569cd6",
  "italic": "font-style: italic",
  "class-name": "color: #4ec9b0",
  "maybe-class-name": "color: #4ec9b0",
  "console": "color: #9cdcfe",
  "parameter": "color: #9cdcfe",
  "interpolation": "color: #9cdcfe",
  "punctuation.interpolation-punctuation": "color: #569cd6",
  "variable": "color: #9cdcfe",
  "imports.maybe-class-name": "color: #9cdcfe",
  "exports.maybe-class-name": "color: #9cdcfe",
  "escape": "color: #d7ba7d",
  "tag.punctuation": "color: #808080",
  "cdata": "color: #808080",
  "attr-value": "color: #ce9178",
  "attr-value.punctuation": "color: #ce9178",
  "attr-value.punctuation.attr-equals": "color: #d4d4d4",
  "namespace": "color: #4ec9b0",
};

const MAX_COMBINED_CLASSES = 4;

function getClassCombinations(classNames: string[]) {
  const pool = classNames.slice(0, MAX_COMBINED_CLASSES);
  const combinations: string[] = [];

  const collect = (chosen: number[], size: number) => {
    if (chosen.length === size) {
      combinations.push(chosen.map((index) => pool[index]).join("."));
      return;
    }
    pool.forEach((_, index) => {
      if (!chosen.includes(index)) collect([...chosen, index], size);
    });
  };

  for (let size = 1; size <= pool.length; size++) collect([], size);
  return combinations;
}

function getTokenStyle(classNames: string[]) {
  const styledClasses = [...new Set(classNames)].filter((name) => name !== "token");
  const declarations = getClassCombinations(styledClasses)
    .map((combination) => TOKEN_STYLES[combination])
    .filter(Boolean);

  return declarations.join("; ");
}

function readClassNames(node: ElementContent) {
  if (node.type !== "element") return [];

  const { className } = node.properties;
  return Array.isArray(className) ? className.map(String) : [];
}

function decorateTokens(
  nodes: ElementContent[],
  inheritedClasses: string[],
  startPosition: number,
  decorations: Decoration[],
) {
  let position = startPosition;

  for (const node of nodes) {
    if (node.type === "element") {
      const classes = [...inheritedClasses, ...readClassNames(node)];
      position = decorateTokens(node.children, classes, position, decorations);
      continue;
    }
    if (node.type !== "text") continue;

    const end = position + node.value.length;
    const style = getTokenStyle(inheritedClasses);
    if (style) decorations.push(Decoration.inline(position, end, { style }));
    position = end;
  }

  return position;
}

function highlightCodeBlocks(doc: ProseMirrorNode) {
  const decorations: Decoration[] = [];

  doc.descendants((node, position) => {
    if (node.type.name !== "codeBlock") return true;

    const { language } = node.attrs;
    if (language && refractor.registered(language)) {
      const tree = refractor.highlight(node.textContent, language);
      decorateTokens(tree.children as ElementContent[], [], position + 1, decorations);
    }
    return false;
  });

  return DecorationSet.create(doc, decorations);
}

const pluginKey = new PluginKey("codeHighlight");

export const codeHighlightPlugin = new Plugin({
  key: pluginKey,
  state: {
    init: (_config, state) => highlightCodeBlocks(state.doc),
    apply: (transaction, decorations) =>
      transaction.docChanged
        ? highlightCodeBlocks(transaction.doc)
        : decorations.map(transaction.mapping, transaction.doc),
  },
  props: {
    decorations: (state) => pluginKey.getState(state),
  },
});
