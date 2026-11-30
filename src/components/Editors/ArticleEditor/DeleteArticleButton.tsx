"use client";

import { useTransition } from "react";
import { LuTrash2 } from "react-icons/lu";
import { deleteArticle } from "@/app/admin/shelf/actions";

const DELETE_FAILED_MESSAGE = "Couldn't delete the article. Please try again.";

type DeleteArticleButtonProps = {
  articleId: string;
  title: string;
  className?: string;
};

export default function DeleteArticleButton({
  articleId,
  title,
  className,
}: DeleteArticleButtonProps) {
  const [isDeleting, startDeleting] = useTransition();

  const label = `Delete ${title}`;

  const handleDelete = () => {
    const isConfirmed = window.confirm(`Delete "${title}"? It will disappear from the shelf.`);
    if (!isConfirmed) return;

    startDeleting(async () => {
      const result = await deleteArticle(articleId);
      if (result.status === "error") window.alert(DELETE_FAILED_MESSAGE);
    });
  };

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={isDeleting}
      className={className}
      aria-label={label}
      title={label}
    >
      <LuTrash2 aria-hidden="true" />
    </button>
  );
}
