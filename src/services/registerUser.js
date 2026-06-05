import { BASE_URL } from "./api.js";

export async function emailExists(email) {
  const res = await fetch(`${BASE_URL}/users?email=${email}`);
  const users = await res.json();

  return users.length > 0;
}

export async function registerUser(user) {
  const res = await fetch(`${BASE_URL}/users`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  });

  return res.json();
}