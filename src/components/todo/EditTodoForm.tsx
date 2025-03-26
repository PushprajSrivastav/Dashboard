"use client";

import { useState } from "react";
import { CheckIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { Todo } from "@/types/todo";

interface EditTodoFormProps {
  todo: Todo;
  onUpdate: (id: number, text: string) => void;
  onCancel: () => void;
}

export default function EditTodoForm({
  todo,
  onUpdate,
  onCancel,
}: EditTodoFormProps) {
  const [text, setText] = useState(todo.text);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onUpdate(todo.id, text.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2 w-full">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 text-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        autoFocus
      />
      <div className="flex gap-2">
        <button
          type="submit"
          className="p-2 text-gray-400 hover:text-green-500 transition-colors duration-200"
        >
          <CheckIcon className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="p-2 text-gray-400 hover:text-red-500 transition-colors duration-200"
        >
          <XMarkIcon className="h-5 w-5" />
        </button>
      </div>
    </form>
  );
}
