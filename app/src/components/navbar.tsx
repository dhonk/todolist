import type { User } from "todolist/types/user";

interface NavbarProps {
	user: User;
}

export function Navbar(props: NavbarProps) {
	return (
		<nav>
			<span>Todo List</span>
			<span>User: {props.user.userName}</span>
		</nav>
	);
}
