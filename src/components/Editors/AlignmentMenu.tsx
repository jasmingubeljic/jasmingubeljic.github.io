"use client";

import { useId, useRef, type ToggleEvent } from "react";
import type { Editor } from "@tiptap/react";
import { MdFormatAlignCenter, MdFormatAlignLeft, MdFormatAlignRight } from "react-icons/md";
import styles from "./Editor.module.css";
import { DEFAULT_ALIGNMENT } from "./textAlign";

const ALIGNMENT_OPTIONS = [
  { id: "left", label: "Align left", icon: <MdFormatAlignLeft /> },
  { id: "center", label: "Align center", icon: <MdFormatAlignCenter /> },
  { id: "right", label: "Align right", icon: <MdFormatAlignRight /> },
];

const MENU_OFFSET = 6;

type AlignmentMenuProps = {
  editor: Editor;
  alignment: string;
  disabled?: boolean;
};

function applyAlignment(editor: Editor, alignment: string) {
  if (alignment === DEFAULT_ALIGNMENT) {
    editor.chain().focus().unsetTextAlign().run();
    return;
  }

  editor.chain().focus().setTextAlign(alignment).run();
}

export default function AlignmentMenu({ editor, alignment, disabled }: AlignmentMenuProps) {
  const menuId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const currentOption =
    ALIGNMENT_OPTIONS.find(({ id }) => id === alignment) ?? ALIGNMENT_OPTIONS[0];

  const placeMenuBelowTrigger = (event: ToggleEvent<HTMLDivElement>) => {
    if (event.newState !== "open") return;

    const { bottom, left } = triggerRef.current.getBoundingClientRect();
    menuRef.current.style.top = `${bottom + MENU_OFFSET}px`;
    menuRef.current.style.left = `${left}px`;
  };

  const selectAlignment = (nextAlignment: string) => {
    menuRef.current.hidePopover();
    applyAlignment(editor, nextAlignment);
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
        {currentOption.icon}
      </button>
      <div
        ref={menuRef}
        id={menuId}
        popover="auto"
        onToggle={placeMenuBelowTrigger}
        className={styles.popoverMenu}
      >
        {ALIGNMENT_OPTIONS.map(({ id, label, icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => selectAlignment(id)}
            className={id === alignment ? styles.active : undefined}
            aria-label={label}
            title={label}
          >
            {icon}
          </button>
        ))}
      </div>
    </>
  );
}
