"use client";

import { useState, type KeyboardEvent } from "react";
import { MdClose } from "react-icons/md";
import styles from "./TagInput.module.css";

const MAX_TAGS = 10;
const SEPARATOR = ",";

type TagInputProps = {
  id: string;
  tags: string[];
  onChange: (tags: string[]) => void;
};

function hasTag(tags: string[], tag: string) {
  const lowercaseTag = tag.toLowerCase();
  return tags.some((existingTag) => existingTag.toLowerCase() === lowercaseTag);
}

function addUniqueTags(currentTags: string[], rawTags: string[]) {
  const nextTags = [...currentTags];

  for (const rawTag of rawTags) {
    const tag = rawTag.trim();
    const isNewTag = tag !== "" && !hasTag(nextTags, tag);
    const hasRoom = nextTags.length < MAX_TAGS;

    if (isNewTag && hasRoom) nextTags.push(tag);
  }

  return nextTags;
}

export default function TagInput({ id, tags, onChange }: TagInputProps) {
  const [draft, setDraft] = useState("");
  const hintId = `${id}-hint`;
  const isFull = tags.length >= MAX_TAGS;

  const commitDraft = () => {
    onChange(addUniqueTags(tags, [draft]));
    setDraft("");
  };

  const removeTag = (tagToRemove: string) => {
    onChange(tags.filter((tag) => tag !== tagToRemove));
  };

  const handleChange = (value: string) => {
    if (!value.includes(SEPARATOR)) {
      setDraft(value);
      return;
    }

    const parts = value.split(SEPARATOR);
    const unfinishedTag = parts.pop();

    onChange(addUniqueTags(tags, parts));
    setDraft(unfinishedTag.trimStart());
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      commitDraft();
      return;
    }

    const shouldRemoveLastTag =
      event.key === "Backspace" && draft === "" && tags.length > 0;

    if (shouldRemoveLastTag) removeTag(tags[tags.length - 1]);
  };

  return (
    <>
      <div className={styles.tagInput}>
        {tags.length > 0 && (
          <ul className={styles.tags}>
            {tags.map((tag) => (
              <li key={tag} className={styles.tag}>
                {tag}
                <button
                  type="button"
                  onClick={() => removeTag(tag)}
                  className={styles.removeButton}
                  aria-label={`Remove tag ${tag}`}
                  title={`Remove tag ${tag}`}
                >
                  <MdClose aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
        <input
          id={id}
          type="text"
          value={draft}
          onChange={(event) => handleChange(event.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={commitDraft}
          placeholder={isFull ? `Up to ${MAX_TAGS} tags` : "Add a tag…"}
          aria-describedby={hintId}
          className={styles.input}
        />
      </div>
      <p id={hintId} className={styles.hint}>
        Press Enter or comma to add a tag, up to {MAX_TAGS}.
      </p>
    </>
  );
}
