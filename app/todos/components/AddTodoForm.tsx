"use client";

import { useState } from "react";

export function AddTodoForm() {
  const [title, setTitle] = useState<string>("");

  return (
    <div>
      <input
        type="text"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="TODOを入力"
      />
      <p>入力中：{title}</p>
    </div>
  );
}
