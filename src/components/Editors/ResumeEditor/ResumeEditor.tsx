"use client";

import { startTransition, useActionState } from "react";
import { useEditor, EditorContent, Extension, type JSONContent } from "@tiptap/react";
import Document from "@tiptap/extension-document";
import Paragraph from "@tiptap/extension-paragraph";
import Text from "@tiptap/extension-text";
import { Placeholder, UndoRedo } from "@tiptap/extensions";
import styles from "./ResumeEditor.module.css";
import editorStyles from "../Editor.module.css";
import SaveBar, { INITIAL_SAVE_RESULT, type SaveResult } from "../SaveBar";
import { saveResumeUrl } from "@/app/admin/resume/actions";

// Allow exactly one paragraph, so the content stays on a single line
const OneLineDocument = Document.extend({ content: "paragraph" });

// Stop Enter from creating a new line
const DisableEnter = Extension.create({
  name: "disableEnter",
  addKeyboardShortcuts() {
    return { Enter: () => true };
  },
});

const INVALID_URL_MESSAGE = "Enter a full link starting with http:// or https://.";

function toOneLineDocument(text: string): JSONContent {
  const paragraphContent = text ? [{ type: "text", text }] : [];
  return { type: "doc", content: [{ type: "paragraph", content: paragraphContent }] };
}

const saveUrl = (_previousResult: SaveResult, enteredUrl: string) =>
  saveResumeUrl(enteredUrl);

const ResumeEditor = ({ initialUrl }: { initialUrl: string }) => {
  const [saveResult, save, isSaving] = useActionState(saveUrl, INITIAL_SAVE_RESULT);

  // Plain text only: no marks or other nodes, so the content is never HTML
  const editor = useEditor({
    extensions: [
      OneLineDocument,
      Paragraph,
      Text,
      UndoRedo,
      DisableEnter,
      Placeholder.configure({ placeholder: "https://..." }),
    ],
    content: toOneLineDocument(initialUrl),
    // Don't render immediately on the server to avoid SSR issues
    immediatelyRender: false,
    editorProps: {
      attributes: { class: styles.singleLine, "aria-label": "Resume link" },
    },
  });

  if (!editor) return null;

  const handleSave = () => {
    startTransition(() => save(editor.getText()));
  };

  return (
    <>
      <div className={editorStyles.field}>
        <label className={editorStyles.label}>Resume external URL</label>
        <EditorContent editor={editor} />
      </div>
      <SaveBar
        result={saveResult}
        isSaving={isSaving}
        onSave={handleSave}
        customMessages={{ invalid: INVALID_URL_MESSAGE }}
      />
    </>
  );
};

export default ResumeEditor;
