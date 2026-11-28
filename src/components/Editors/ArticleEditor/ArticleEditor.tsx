"use client";

import { useState, type FormEvent } from "react";
import {
  useEditor,
  useEditorState,
  EditorContent,
  type Editor,
} from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { MdUndo, MdRedo } from "react-icons/md";
import { LuCode, LuSquareCode } from "react-icons/lu";
import TagInput from "../TagInput/TagInput";
import styles from "../Editor.module.css";
import articleStyles from "@/components/Articles/ArticleContent.module.css";

const PLACEHOLDER_TITLE = "Article title";

const PLACEHOLDER_CONTENT = "<p>Placeholder content</p>";

const MenuBar = ({ editor }: { editor: Editor }) => {
  const state = useEditorState({
    editor,
    selector: ({ editor }) => ({
      isCode: editor.isActive("code"),
      isCodeBlock: editor.isActive("codeBlock"),
      canUndo: editor.can().undo(),
      canRedo: editor.can().redo(),
    }),
  });

  const buttons = [
    {
      label: "Inline code",
      icon: <LuCode />,
      active: state.isCode,
      run: () => editor.chain().focus().toggleCode().run(),
    },
    {
      label: "Code block",
      icon: <LuSquareCode />,
      active: state.isCodeBlock,
      run: () => editor.chain().focus().toggleCodeBlock().run(),
    },
    {
      label: "Undo",
      icon: <MdUndo />,
      disabled: !state.canUndo,
      run: () => editor.chain().focus().undo().run(),
    },
    {
      label: "Redo",
      icon: <MdRedo />,
      disabled: !state.canRedo,
      run: () => editor.chain().focus().redo().run(),
    },
  ];

  return (
    <div className={styles.menuBar}>
      {buttons.map(({ label, icon, active, disabled, run }) => (
        <button
          key={label}
          type="button"
          onClick={run}
          disabled={disabled}
          className={active ? styles.active : undefined}
          aria-label={label}
          title={label}
        >
          {icon}
        </button>
      ))}
    </div>
  );
};

const ArticleEditor = () => {
  const [title, setTitle] = useState(PLACEHOLDER_TITLE);
  const [tags, setTags] = useState<string[]>([]);
  const [wasSubmitted, setWasSubmitted] = useState(false);

  const editor = useEditor({
    extensions: [StarterKit.configure({ heading: false })],
    content: PLACEHOLDER_CONTENT,
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class: `${styles.content} ${articleStyles.article}`,
        "aria-label": "Article content",
        "aria-required": "true",
      },
    },
  });

  const isContentEmpty = useEditorState({
    editor,
    selector: ({ editor }) => editor?.isEmpty ?? true,
  });

  if (!editor) return null;

  const isTitleEmpty = title.trim() === "";
  const showTitleError = wasSubmitted && isTitleEmpty;
  const showContentError = wasSubmitted && isContentEmpty;
  const editorClassName = showContentError
    ? `${styles.editor} ${styles.invalid}`
    : styles.editor;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setWasSubmitted(true);

    if (isTitleEmpty || isContentEmpty) return;

    console.log({ title: title.trim(), content: editor.getHTML(), tags });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className={styles.form}>
      <div className={styles.field}>
        <label htmlFor="article-title" className={styles.label}>
          Title
          <span className={styles.required} aria-hidden="true">
            *
          </span>
        </label>
        <input
          id="article-title"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          required
          aria-invalid={showTitleError}
          aria-describedby={showTitleError ? "article-title-error" : undefined}
          className={styles.textInput}
        />
        {showTitleError && (
          <p id="article-title-error" role="alert" className={styles.error}>
            Title is required.
          </p>
        )}
      </div>
      <div className={styles.field}>
        <span className={styles.label}>
          Content
          <span className={styles.required} aria-hidden="true">
            *
          </span>
        </span>
        <div className={editorClassName}>
          <MenuBar editor={editor} />
          <EditorContent editor={editor} />
        </div>
        {showContentError && (
          <p role="alert" className={styles.error}>
            Content is required.
          </p>
        )}
      </div>
      <div className={styles.field}>
        <label htmlFor="article-tags" className={styles.label}>
          Tags
        </label>
        <TagInput id="article-tags" tags={tags} onChange={setTags} />
      </div>
      <div className={styles.actions}>
        <button type="submit" className="button">
          Log data
        </button>
      </div>
    </form>
  );
};

export default ArticleEditor;
