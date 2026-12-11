import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import type { User } from "./types/user";

import { loginUser } from "./services/userservice";

import { Navbar } from "todolist/components/navbar";

interface todoEntry {
	date: string;
	entry: string;
	status: number;
}

const getTestEntry = (n: number): todoEntry => {
	return {
		date: new Date().toDateString(),
		entry: `This is entry ${n}`,
		status: 0,
	};
};

const getTestEntries = (n: number): todoEntry[] => {
	const output = [];
	for (let i = 1; i < n; i++) {
		output.push(getTestEntry(n));
	}
	return output;
};

function TodoRow(entry: todoEntry) {
	return (
		<tr>
			<td>{entry.date}</td>
			<td>{entry.entry}</td>
			<td>{entry.status}</td>
		</tr>
	);
}

function TodoList() {
	return (
		<table>
			<thead>
				<tr>
					<th>Date</th>
					<th>Todo</th>
					<th>Status</th>
				</tr>
			</thead>
			<tbody>
				{getTestEntries(5).map((entry) => (
					<TodoRow {...entry} />
				))}
			</tbody>
		</table>
	);
}

function TodoForm() {
	return (
		<form>
			<input></input>
			<button>Submit</button>
		</form>
	);
}

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<Navbar
			{...{
				user: await loginUser({
					email: "temp@temp.com",
					password: "temppass",
				}),
			}}
		/>
		<TodoForm />
		<TodoList />
	</StrictMode>,
);
