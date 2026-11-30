"use client";

import { startTransition, useActionState } from "react";
import {
  useEditor,
  useEditorState,
  EditorContent,
  type Editor,
  type JSONContent,
} from "@tiptap/react";
import {
  MdUndo,
  MdRedo,
  MdLink,
  MdFormatBold,
  MdFormatItalic,
} from "react-icons/md";
import styles from "../Editor.module.css";
import SaveBar, { INITIAL_SAVE_RESULT, type SaveResult } from "../SaveBar";
import { portfolioExtensions } from "./extensions";
import { savePageContent } from "@/app/admin/actions";

const MenuBar = ({ editor }: { editor: Editor }) => {
  // Tiptap v3 doesn't re-render on every transaction, so subscribe to the state the toolbar needs
  const state = useEditorState({
    editor,
    selector: ({ editor }) => ({
      isBold: editor.isActive("bold"),
      isItalic: editor.isActive("italic"),
      isCode: editor.isActive("code"),
      isLink: editor.isActive("link"),
      canUndo: editor.can().chain().undo().run(),
      canRedo: editor.can().chain().redo().run(),
    }),
  });

  const buttons = [
    {
      label: "Bold",
      icon: <MdFormatBold />,
      active: state.isBold,
      run: () => editor.chain().focus().toggleBold().run(),
    },
    {
      label: "Italic",
      icon: <MdFormatItalic />,
      active: state.isItalic,
      run: () => editor.chain().focus().toggleItalic().run(),
    },
  ];

  const setLink = () => {
    const previousUrl = editor.getAttributes("link").href;
    const url = window.prompt("URL", previousUrl);

    // Cancelled
    if (url === null) return;

    // Empty input removes the link
    if (url === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }

    editor
      .chain()
      .focus()
      .extendMarkRange("link")
      .setLink({ href: url, class: "repository-link" })
      .run();
  };

  return (
    <div className={styles.menuBar}>
      {buttons.map(({ label, icon, active, run }) => (
        <button
          key={label}
          type="button"
          onClick={run}
          className={active ? styles.active : undefined}
          aria-label={label}
          title={label}
        >
          {icon}
        </button>
      ))}
      <button
        type="button"
        onClick={setLink}
        className={state.isLink ? styles.active : undefined}
        aria-label="Link"
        title="Link"
      >
        <MdLink />
      </button>
      <button
        type="button"
        onClick={() => editor.chain().focus().undo().run()}
        disabled={!state.canUndo}
        aria-label="Undo"
        title="Undo"
      >
        <MdUndo />
      </button>
      <button
        type="button"
        onClick={() => editor.chain().focus().redo().run()}
        disabled={!state.canRedo}
        aria-label="Redo"
        title="Redo"
      >
        <MdRedo />
      </button>
    </div>
  );
};

const saveContent = (_previousResult: SaveResult, serializedContent: string) =>
  savePageContent("portfolio", serializedContent);

const PortfolioEditor = ({ initialContent }: { initialContent: JSONContent }) => {
  const [saveResult, save, isSaving] = useActionState(
    saveContent,
    INITIAL_SAVE_RESULT,
  );

  const editor = useEditor({
    extensions: portfolioExtensions,
    content: initialContent,
    // Don't render immediately on the server to avoid SSR issues
    immediatelyRender: false,
    editorProps: {
      attributes: { class: styles.content },
    },
  });

  if (!editor) return null;

  const handleSave = () => {
    startTransition(() => save(JSON.stringify(editor.getJSON())));
  };

  return (
    <>
      <div className={styles.editor}>
        <MenuBar editor={editor} />
        <EditorContent editor={editor} />
      </div>
      <SaveBar result={saveResult} isSaving={isSaving} onSave={handleSave} />
    </>
  );
};

export default PortfolioEditor;
