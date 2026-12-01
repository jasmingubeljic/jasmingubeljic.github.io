"use client";

import {
  startTransition,
  useActionState,
  useId,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
  type ToggleEvent,
} from "react";
import {
  useEditor,
  useEditorState,
  EditorContent,
  type Editor,
  type JSONContent,
} from "@tiptap/react";
import {
  MdFormatAlignCenter,
  MdFormatAlignLeft,
  MdFormatAlignRight,
  MdFormatBold,
  MdFormatItalic,
  MdUndo,
  MdRedo,
} from "react-icons/md";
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

const TEXT_ALIGNMENTS = [
  { id: "left", label: "Align left", icon: <MdFormatAlignLeft /> },
  { id: "center", label: "Align center", icon: <MdFormatAlignCenter /> },
  { id: "right", label: "Align right", icon: <MdFormatAlignRight /> },
];

const DEFAULT_ALIGNMENT = "left";

const MENU_OFFSET = 6;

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

type AlignmentMenuProps = {
  alignment: string;
  disabled: boolean;
  onSelect: (alignment: string) => void;
};

const AlignmentMenu = ({ alignment, disabled, onSelect }: AlignmentMenuProps) => {
  const menuId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const currentAlignment =
    TEXT_ALIGNMENTS.find(({ id }) => id === alignment) ?? TEXT_ALIGNMENTS[0];

  const placeMenuBelowTrigger = (event: ToggleEvent<HTMLDivElement>) => {
    if (event.newState !== "open") return;

    const { bottom, left } = triggerRef.current.getBoundingClientRect();
    menuRef.current.style.top = `${bottom + MENU_OFFSET}px`;
    menuRef.current.style.left = `${left}px`;
  };

  const selectAlignment = (nextAlignment: string) => {
    menuRef.current.hidePopover();
    onSelect(nextAlignment);
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        popoverTarget={menuId}
        disabled={disabled}
        aria-label="Text alignment"
        title="Text alignment"
      >
        {currentAlignment.icon}
      </button>
      <div
        ref={menuRef}
        id={menuId}
        popover="auto"
        onToggle={placeMenuBelowTrigger}
        className={styles.popoverMenu}
      >
        {TEXT_ALIGNMENTS.map(({ id, label, icon }) => (
          <ToolbarButton
            key={id}
            label={label}
            icon={icon}
            active={id === alignment}
            run={() => selectAlignment(id)}
          />
        ))}
      </div>
    </>
  );
};

const MenuBar = ({ editor }: { editor: Editor }) => {
  const state = useEditorState({
    editor,
    selector: ({ editor }) => ({
      isBold: editor.isActive("bold"),
      isItalic: editor.isActive("italic"),
      isCode: editor.isActive("code"),
      textAlign: editor.getAttributes("paragraph").textAlign ?? DEFAULT_ALIGNMENT,
      isCodeBlock: editor.isActive("codeBlock"),
      codeLanguage: editor.getAttributes("codeBlock").language ?? "",
      canUndo: editor.can().undo(),
      canRedo: editor.can().redo(),
    }),
  });

  const textButtons = [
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
    {
      label: "Inline code",
      icon: <LuCode />,
      active: state.isCode,
      run: () => editor.chain().focus().toggleCode().run(),
    },
  ];

  const setTextAlignment = (alignment: string) => {
    if (alignment === DEFAULT_ALIGNMENT) {
      editor.chain().focus().unsetTextAlign().run();
      return;
    }

    editor.chain().focus().setTextAlign(alignment).run();
  };

  const codeBlockButton = {
    label: "Code block",
    icon: <LuSquareCode />,
    active: state.isCodeBlock,
    run: () => editor.chain().focus().toggleCodeBlock().run(),
  };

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
        {textButtons.map((button) => (
          <ToolbarButton key={button.label} {...button} />
        ))}
      </div>
      <div className={`${styles.toolGroup} ${styles.joinedTools}`}>
        <ToolbarButton {...codeBlockButton} />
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
        <AlignmentMenu
          alignment={state.textAlign}
          disabled={state.isCodeBlock}
          onSelect={setTextAlignment}
        />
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
  const slugDescription = visibleSlugError
    ? "article-slug-hint article-slug-error"
    : "article-slug-hint";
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
          aria-describedby={slugDescription}
          className={styles.textInput}
        />
        <p id="article-slug-hint" className={styles.hint}>
          Article address: /shelf/{trimmedSlug || "your-slug"}. Descriptive words help SEO;
          changes break links.
        </p>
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
