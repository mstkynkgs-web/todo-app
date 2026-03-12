"use client";

import { useState, useEffect } from "react";

export default function TodoApp() {
    const [todos, setTodos] = useState<{ id: number; text: string; completed: boolean }[]>([]);
    const [input, setInput] = useState("");
	const [isInitialized, setIsInitialized] = useState(false);
	const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

    //データの読込
    useEffect(() => {
        const savedTodos = localStorage.getItem("my-todos");
        if (savedTodos) {
            setTodos(JSON.parse(savedTodos));
        }
		setIsInitialized(true);
	}, []);

    //データ保存
    useEffect(() => {
        if (isInitialized) {
            localStorage.setItem("my-todos", JSON.stringify(todos));
        }
    }, [todos, isInitialized]);

    const addTodo = () => {
        if (!input.trim()) return;
        setTodos([...todos, { id: Date.now(), text: input, completed: false }]);
        setInput("");
    };

    const deleteTodo = (id: number) => {
        setTodos(todos.filter((todo) => todo.id !== id));
    };

    const toggleTodo = (id: number) => {
        setTodos(
            todos.map((todo) =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo,
            ),
        );
    };

    const clearAll = () => {
        if (confirm("すべてのタスクを削除しますか？")) {
            setTodos([]);
        }
    };

    const clearCompleted = () => {
        setTodos(todos.filter((todo) => !todo.completed));
    };

    const filteredTodos = todos.filter((todo) => {
        if (filter === "active") return !todo.completed;
        if (filter === "completed") return todo.completed;
        return true;
    })

    //ハイドレーション・ガード
    if (!isInitialized) return null;
    
    return (
        <main className="min-h-screen bg-slate-50 py-12 flex flex-col items-center">
            <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl">
                <h1 className="text-3xl font-bold text-slate-800 mb-8 text-center">
                    ToDo List
                </h1>

                <div className="flex gap-2 mb-8">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        className="flex-1 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 text-slate-900"
                        placeholder="新しいタスク..."
                        onKeyDown={(e) => e.key === "Enter" && addTodo()}
                    />
                    <button
                        onClick={addTodo}
                        className="bg-blue-600 text-white px-5 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-transform active:scale-95">
                        追加
                    </button>
                </div>

                <div className="flex justify-center gap-4 mb-6">
                    {(["all", "active", "completed"] as const).map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-3 py-1 text-sm rounded-full transition-all ${
                                filter === f 
                                ? "bg-blue-600 text-white shadow-md"
                                : "text-slate-500 hover:bg-slate-200"
                            }`}
                        >
                            {f === "all" ? "すべて" : f === "active" ? "未完了" : "完了済み"}
                        </button>
                    ))}
                </div>

                <ul className="space-y-3">
                    {filteredTodos.map((todo) => (
                        <li
                            key={todo.id}
                            className="group flex justify-between items-center p-4 bg-slate-50 rounded-xl border border-slate-100 hover:border-blue-200 transition-all animate-in fade-in slide-in-from-top-2 duration-200">
                            <input
                                type="checkbox"
                                checked={todo.completed}
                                onChange={() => toggleTodo(todo.id)}
                                className="w-5 h-5 mr-4 cursor-pointer accent-blue-600"
                            />
                            <span
                                className={`flex-1 transition-all duration-500 ${todo.completed ? "text-slate-400 line-through " : "text-slate-700"}`}
                                onClick={() => toggleTodo(todo.id)}>
                                {todo.text}
                            </span>
                            <button
                                onClick={() => deleteTodo(todo.id)}
                                className="text-slate-400 hover:text-red-500 transition-colors p-1">
                                削除
                            </button>
                        </li>
                    ))}
                    {todos.length === 0 && (
                        <p className="text-center text-slate-400 text-sm py-4">
                            タスクはありません
                        </p>
                    )}
                </ul>

                {/* 全削除・タスク完了済み削除 */}
                {todos.length > 0 && (
                    <div className="mt-8 flex gap-4 justify-between border-t border-slate-100 pt-6">
                        <button
                            onClick={clearCompleted}
                            className="text-sm text-slate-500 hover:text-blue-600 trandition-colors">
                            完了済みを削除
                        </button>
                        <button
                            onClick={clearAll}
                            className="text-sm text-red-400 hover:text-red-600 trandition-colors">
                            全て削除
                        </button>
                    </div>
                )}
            </div>
        </main>
    );
}
