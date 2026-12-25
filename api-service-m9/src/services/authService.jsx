const USERS_KEY = "registeredUsers";
const TOKEN_KEY = "accessToken";
const CURRENT_USER_KEY = "currentUser";

export const registerUser = (userData) => {
  const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");

  const userExists = users.some(
    (user) => user.username === userData.username
  );

  if (userExists) {
    throw new Error("Username already exists.");
  }

  const newUser = {
    id: Date.now(),
    name: userData.name,
    username: userData.username,
    password: userData.password,
  };

  users.push(newUser);

  localStorage.setItem(USERS_KEY, JSON.stringify(users));

  return { message: "Registration successful!" };
};

export const loginUser = (credentials) => {
  const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");

  const user = users.find(
    (item) =>
      item.username === credentials.username &&
      item.password === credentials.password
  );

  if (!user) {
    throw new Error("Invalid username or password.");
  }

  const token = `demo-token-${user.id}`;

  localStorage.setItem(TOKEN_KEY, token);

  localStorage.setItem(
    CURRENT_USER_KEY,
    JSON.stringify({
      id: user.id,
      name: user.name,
      username: user.username,
    })
  );

  return user;
};

export const logoutUser = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(CURRENT_USER_KEY);
};

// login status
export const isAuthenticated = () => {
  return Boolean(localStorage.getItem(TOKEN_KEY));
};

// login user
export const getCurrentUser = () => {
  return JSON.parse(localStorage.getItem(CURRENT_USER_KEY) || "null");
};