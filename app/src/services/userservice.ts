import type { UserCredentials, User } from "todolist/types/user";

const TEMP_USER: User = {
	userId: 0,
	userName: "TempUser",
	userEmail: "temp@user.com",
};

/**
 * Attempts to log a user in, returns the User object that's created
 *
 * @param email - The user's email
 * @param password - The user's password
 *
 * @returns {@link User}
 *
 * @throws {@link ValidationError}
 * Thrown if email not formatted correctly
 *
 * @throws {@link AuthError}
 * Thrown if login credentials are incorrect, either if email not found or
 * if login information is incorrect.
 */
export async function loginUser(credentials: UserCredentials): Promise<User> {
	return Promise.resolve(TEMP_USER);
}
