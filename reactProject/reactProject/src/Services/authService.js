// services/authService.js

const USERS_KEY = 'quickbite_users';
const CURRENT_USER_KEY = 'quickbite_currentUser';

export const getUsers = () =>
  JSON.parse(localStorage.getItem(USERS_KEY)) || [];

export const saveUsers = (users) =>
  localStorage.setItem(USERS_KEY, JSON.stringify(users));

export const signupUser = ({ name, email, password }) => {
  const users = getUsers();

  const exists = users.some(u => u.email === email);
  if (exists) {
    throw new Error('User already exists');
  }

  const newUser = {
    id: crypto.randomUUID(),
    name,
    email,
    password,
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  saveUsers(users);

  localStorage.setItem(
    CURRENT_USER_KEY,
    JSON.stringify({ id: newUser.id, name, email })
  );

  return newUser;
};

export const updateUserPassword = (userId, currentPassword, newPassword) => {
  const users = getUsers();

  let userFound = false;
  let passwordCorrect = false;

  const updatedUsers = users.map(user => {
    if (user.id !== userId) return user;

    userFound = true;

    if (user.password !== currentPassword) {
      return user; // don't update password
    }

    passwordCorrect = true;

    return {
      ...user,
      password: newPassword
    };
  });

  if (!userFound) {
    return { success: false, message: "User not found" };
  }

  if (!passwordCorrect) {
    return { success: false, message: "Current password is incorrect" };
  }

  localStorage.setItem('quickbite_users', JSON.stringify(updatedUsers));
  return { success: true };
};


export const updateUserInStorage = (updatedUser) => {
  const users = getUsers();

  const updatedUsers = users.map(user =>
    user.id === updatedUser.id ? { ...user, ...updatedUser } : user
  );

  localStorage.setItem(
    'quickbite_users',
    JSON.stringify(updatedUsers)
  );

  // Also update current session
  localStorage.setItem(
    'quickbite_currentUser',
    JSON.stringify(updatedUser)
  );

  return updatedUser;
};


export const loginUser = ({ email, password }) => {
  const users = getUsers();

  const existingUser = users.find(
    u => u.email === email && u.password === password
  );

  if (!existingUser) {
    throw new Error('Invalid email or password');
  }

  localStorage.setItem(
    CURRENT_USER_KEY,
    JSON.stringify({ id: existingUser.id, name: existingUser.name, email })
  );

  return existingUser;
};

export const logoutUser = () => {
  localStorage.removeItem(CURRENT_USER_KEY);
};
