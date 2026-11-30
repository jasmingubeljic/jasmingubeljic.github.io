"use client";

import {
  startTransition,
  useActionState,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  useEditor,
  useEditorState,
  EditorContent,
  type Editor,
  type JSONContent,
} from "@tiptap/react";
import { MdUndo, MdRedo } from "react-icons/md";
import { LuCode, LuSquareCode } from "react-icons/lu";
import TagInput from "../TagInput/TagInput";
import SaveBar, { INITIAL_SAVE_RESULT, type SaveResult } from "../SaveBar";
import styles from "../Editor.module.css";
import articleStyles from "@/components/Articles/ArticleContent.module.css";
import { saveArticle } from "@/app/admin/shelf/actions";
import { CODE_LANGUAGES, articleEditorExtensions } from "./extensions";
import { isSlugFormatted, slugify } from "./slug";

type EditableArticle = {
  slug: string;
  title: string;
  content: JSONContent;
  tags: string[];
};

type ArticleEditorProps = {
  articleId: string | null;
  initialArticle: EditableArticle;
};

type SaveRequest = { articleId: string | null; serializedArticle: string };

const SAVE_MESSAGES = {
  invalid: "Check the slug, title, content and tags, then save again.",
  conflict: "Another article already uses this slug.",
};

const saveArticleRequest = (_previousResult: SaveResult, request: SaveRequest) =>
  saveArticle(request.articleId, request.serializedArticle);

function getSlugError(slug: string, initialSlug: string) {
  if (slug === "") return "Slug is required.";
  if (slug === initialSlug || isSlugFormatted(slug)) return null;

  return "Use lowercase letters, numbers and single hyphens only.";
}

type ToolbarButtonProps = {
  label: string;
  icon: ReactNode;
  run: () => void;
  active?: boolean;
  disabled?: boolean;
};

const ToolbarButton = ({ label, icon, run, active, disabled }: ToolbarButtonProps) => (
  <button
    type="button"
    onClick={run}
    disabled={disabled}
    className={active ? styles.active : undefined}
    aria-label={label}
    title={label}
  >
    {icon}
  </button>
);

const MenuBar = ({ editor }: { editor: Editor }) => {
  const state = useEditorState({
    editor,
    selector: ({ editor }) => ({
      isCode: editor.isActive("code"),
      isCodeBlock: editor.isActive("codeBlock"),
      codeLanguage: editor.getAttributes("codeBlock").language ?? "",
      canUndo: editor.can().undo(),
      canRedo: editor.can().redo(),
    }),
  });

  const codeButtons = [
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
  ];

  const historyButtons = [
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

  const setCodeLanguage = (language: string) => {
    editor
      .chain()
      .focus()
      .updateAttributes("codeBlock", { language: language || null })
      .run();
  };

  return (
    <div className={styles.menuBar}>
      <div className={styles.toolGroup}>
        {codeButtons.map((button) => (
          <ToolbarButton key={button.label} {...button} />
        ))}
        <select
          className={styles.select}
          value={state.isCodeBlock ? state.codeLanguage : ""}
          onChange={(event) => setCodeLanguage(event.target.value)}
          disabled={!state.isCodeBlock}
          aria-label="Code block language"
          title="Code block language"
        >
          <option value="">Plain text</option>
          {CODE_LANGUAGES.map(({ id, label }) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </select>
      </div>
      <div className={styles.toolGroup}>
        {historyButtons.map((button) => (
          <ToolbarButton key={button.label} {...button} />
        ))}
      </div>
    </div>
  );
};

const ArticleEditor = ({ articleId, initialArticle }: ArticleEditorProps) => {
  const [title, setTitle] = useState(initialArticle.title);
  const [slug, setSlug] = useState(initialArticle.slug);
  const [slugFollowsTitle, setSlugFollowsTitle] = useState(initialArticle.slug === "");
  const [tags, setTags] = useState<string[]>(initialArticle.tags);
  const [wasSubmitted, setWasSubmitted] = useState(false);
  const [saveResult, save, isSaving] = useActionState(
    saveArticleRequest,
    INITIAL_SAVE_RESULT,
  );

  const editor = useEditor({
    extensions: articleEditorExtensions,
    content: initialArticle.content,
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
  const trimmedSlug = slug.trim();
  const slugError = getSlugError(trimmedSlug, initialArticle.slug);
  const visibleSlugError = wasSubmitted ? slugError : null;
  const showContentError = wasSubmitted && isContentEmpty;
  const editorClassName = showContentError
    ? `${styles.editor} ${styles.invalid}`
    : styles.editor;

  const submitArticle = () => {
    setWasSubmitted(true);

    if (isTitleEmpty || isContentEmpty || slugError) return;

    const article = {
      slug: trimmedSlug,
      title: title.trim(),
      content: editor.getJSON(),
      tags,
    };
    const serializedArticle = JSON.stringify(article);
    startTransition(() => save({ articleId, serializedArticle }));
  };

  const handleTitleChange = (nextTitle: string) => {
    setTitle(nextTitle);
    if (slugFollowsTitle) setSlug(slugify(nextTitle));
  };

  const handleSlugChange = (nextSlug: string) => {
    setSlug(nextSlug);
    setSlugFollowsTitle(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    submitArticle();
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
          onChange={(event) => handleTitleChange(event.target.value)}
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
        <label htmlFor="article-slug" className={styles.label}>
          Slug
          <span className={styles.required} aria-hidden="true">
            *
          </span>
        </label>
        <input
          id="article-slug"
          type="text"
          value={slug}
          onChange={(event) => handleSlugChange(event.target.value)}
          required
          spellCheck={false}
          aria-invalid={Boolean(visibleSlugError)}
          aria-describedby={visibleSlugError ? "article-slug-error" : undefined}
          className={styles.textInput}
        />
        {visibleSlugError && (
          <p id="article-slug-error" role="alert" className={styles.error}>
            {visibleSlugError}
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
      <SaveBar
        result={saveResult}
        isSaving={isSaving}
        onSave={submitArticle}
        customMessages={SAVE_MESSAGES}
      />
    </form>
  );
};

export default ArticleEditor;
