"use client";

type TodoItemProps = {
    todo: { id: number; text: string; completed: boolean };
    onToggle: (id: number) => void;
    onDelete: (id: number) => void;    
}

export default function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
        <li
            key={todo.id}
            className="group flex justify-between items-center p-4 bg-slate-50 rounded-xl border border-slate-100 hover:border-blue-200 transition-all animate-in fade-in slide-in-from-top-2 duration-200">
            <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => onToggle(todo.id)}
                className="w-5 h-5 mr-4 cursor-pointer accent-blue-600"
            />
            <span
                className={`flex-1 transition-all duration-500 ${todo.completed ? "text-slate-400 line-through " : "text-slate-700"}`}
                onClick={() => onToggle(todo.id)}>
                {todo.text}
            </span>
            <button
                onClick={() => onDelete(todo.id)}
                className="text-slate-400 hover:text-red-500 transition-colors p-1">
                削除
            </button>
        </li>
    );
}