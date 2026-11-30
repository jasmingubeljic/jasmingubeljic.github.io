import styles from "./Editor.module.css";

export type SaveResult = { status: "idle" | "saved" | "invalid" | "conflict" | "error" };

export const INITIAL_SAVE_RESULT: SaveResult = { status: "idle" };

const DEFAULT_MESSAGES: Record<SaveResult["status"], string> = {
  idle: "",
  saved: "Saved.",
  invalid: "This content can't be saved.",
  conflict: "Another item already uses this value.",
  error: "Couldn't save. Please try again.",
};

type SaveBarProps = {
  result: SaveResult;
  isSaving: boolean;
  onSave: () => void;
  customMessages?: Partial<Record<SaveResult["status"], string>>;
};

const FAILURE_STATUSES: SaveResult["status"][] = ["invalid", "conflict", "error"];

export default function SaveBar({ result, isSaving, onSave, customMessages }: SaveBarProps) {
  const isFailure = FAILURE_STATUSES.includes(result.status);
  const customMessage = customMessages?.[result.status];
  const message = customMessage ?? DEFAULT_MESSAGES[result.status];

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
