// services/authService.js


const USERS_KEY = 'quickbite_users';
const CURRENT_USER_KEY = 'quickbite_currentUser';

export const getUsers = () =>
  JSON.parse(localStorage.getItem(USERS_KEY)) || [];

export const saveUsers = (users) =>
  localStorage.setItem(USERS_KEY, JSON.stringify(users));



export const signupUser = ({ name, email, password }) => {
  const users = getUsers();

  const existingUser = users.find(u => u.email === email);

  if (existingUser) {
    try {
      const loggedInUser = loginUser({ email, password });

      if (loggedInUser.name !== name) {
        throw new Error(
          'User already exists. Please login with the correct name and password.'
        );
      }

      return loggedInUser;
    } catch (err) {
      // Password was wrong
      throw new Error(
        'User already exists. Please login with your correct credentials.'
      );
    }
  }

  // Email doesn't exist → create new user
  const newUser = {
    id: crypto.randomUUID(),
    name,
    email,
    password,
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  saveUsers(users);

  // Auto-login new user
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

  const userByEmail = users.find(u => u.email === email);

  if (!userByEmail) {
    throw new Error("User doesn't exist");
  }

  // Email exists, check password
  if (userByEmail.password !== password) {
    throw new Error("Invalid email or password");
  }

  localStorage.setItem(
    CURRENT_USER_KEY,
    JSON.stringify({ id: userByEmail.id, name: userByEmail.name, email })
  );

  return userByEmail;
};


export const logoutUser = () => {
  localStorage.removeItem(CURRENT_USER_KEY);
};
