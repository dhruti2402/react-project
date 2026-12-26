
const USERS_KEY = "users";
const SESSION_KEY = "authSession";

export const getUsers = () => {
  return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
};

const hashPassword = async (password, salt) => {
  const encoder = new TextEncoder();

  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );

  const hash = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: encoder.encode(salt),
      iterations: 100000,
      hash: "SHA-256",
    },
    key,
    256
  );

  return Array.from(new Uint8Array(hash))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
};

export const registerUser = async (userData) => {
  const users = getUsers();

  const username = userData.username.trim().toLowerCase();
  const email = userData.email.trim().toLowerCase();

  const exists = users.some(
    (user) =>
      user.username === username ||
      user.email === email
  );

  if (exists) {
    throw new Error("Username or email already exists");
  }

  const salt = crypto.randomUUID();

  const passwordHash = await hashPassword(
    userData.password,
    salt
  );

  const newUser = {
    id: Date.now(),
    username,
    email,
    salt,
    passwordHash,
  };

  localStorage.setItem(
    USERS_KEY,
    JSON.stringify([...users, newUser])
  );

  return {
    id: newUser.id,
    username,
    email,
  };
};

const createSession = (user) => {
  const session = {
    user,

    accessToken: `demo-access-${crypto.randomUUID()}`,
    refreshToken: `demo-refresh-${crypto.randomUUID()}`,

    expiresAt: Date.now() + 60 * 1000,
    refreshExpiresAt: Date.now() + 5 * 60 * 1000,
  };

  localStorage.setItem(
    SESSION_KEY,
    JSON.stringify(session)
  );

  return session;
};

export const loginUser = async (credentials) => {
  const users = getUsers();

  const username = credentials.username.trim().toLowerCase();

  const user = users.find(
    (item) => item.username === username
  );

  if (!user) {
    throw new Error("Invalid username or password");
  }

  const passwordHash = await hashPassword(
    credentials.password,
    user.salt
  );

  if (passwordHash !== user.passwordHash) {
    throw new Error("Invalid username or password");
  }

  const userData = {
    id: user.id,
    username: user.username,
    email: user.email,
  };

  createSession(userData);

  return userData;
};

// Get current user
export const getCurrentUser = () => {
  const session = getSession();

  return session?.user || null;
};

export const getSession = () => {
  return JSON.parse(localStorage.getItem(SESSION_KEY));
};

export const refreshSession = () => {
  const session = getSession();

  if (!session || Date.now() > session.refreshExpiresAt) {
    logoutUser();
    throw new Error("Refresh token expired");
  }

  const newSession = {
    ...session,
    accessToken: `demo-access-${crypto.randomUUID()}`,
    expiresAt: Date.now() + 60 * 1000,
  };

  localStorage.setItem(
    SESSION_KEY,
    JSON.stringify(newSession)
  );

  return newSession;
};

export const logoutUser = () => {
  localStorage.removeItem(SESSION_KEY);
};
