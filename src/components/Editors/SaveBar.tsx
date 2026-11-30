import styles from "./Editor.module.css";

export type SaveResult = { status: "idle" | "saved" | "invalid" | "error" };

export const INITIAL_SAVE_RESULT: SaveResult = { status: "idle" };

const DEFAULT_MESSAGES: Record<SaveResult["status"], string> = {
  idle: "",
  saved: "Saved.",
  invalid: "This content can't be saved.",
  error: "Couldn't save. Please try again.",
};

type SaveBarProps = {
  result: SaveResult;
  isSaving: boolean;
  onSave: () => void;
  invalidMessage?: string;
};

export default function SaveBar({ result, isSaving, onSave, invalidMessage }: SaveBarProps) {
  const isFailure = result.status === "error" || result.status === "invalid";
  const message =
    result.status === "invalid" && invalidMessage
      ? invalidMessage
      : DEFAULT_MESSAGES[result.status];

  return (
    <div className={styles.actions}>
      <p role="status" className={isFailure ? styles.error : styles.saveMessage}>
        {message}
      </p>
      <button type="button" onClick={onSave} disabled={isSaving} className="button">
        {isSaving ? "Saving..." : "Save"}
      </button>
    </div>
  );
}
