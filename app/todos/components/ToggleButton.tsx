"use client";

type ToggleButtonProps = {
  id: number;
  completed: boolean;
};

export function ToggleButton({ id, completed }: ToggleButtonProps) {
  return (
    <button
      onClick={() => {
        console.log(id);
      }}
    >
      {completed ? "未完了に戻す" : "完了にする"}
    </button>
  );
}
