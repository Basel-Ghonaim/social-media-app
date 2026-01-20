export const loginFields = {
  username: {
    name: "username",
    type: "text",
    placeholder: "Username or Email",
  },
  password: {
    name: "password",
    type: "password",
    placeholder: "Password",
  },
  rememberMe: {
    name: "rememberMe",
    type: "checkbox",
    label: "Remember Me",
  },
} as const;

export const registerFields = {
  profile_image: {
    name: "profile_image",
    type: "file",
    label: "Add Your Profile Photo",
  },
  name: {
    name: "name",
    type: "text",
    placeholder: "Name",
  },
  username: {
    name: "username",
    type: "text",
    placeholder: "Username",
  },
  email: {
    name: "email",
    type: "email",
    placeholder: "Email",
  },
  password: {
    name: "password",
    type: "password",
    placeholder: "Password",
  },
  confirmPassword: {
    name: "confirmPassword",
    type: "password",
    placeholder: "Confirm Password",
  },
} as const;
