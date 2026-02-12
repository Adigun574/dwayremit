let nextId = 4;

const seedUsers = [
  { id: 1, name: "Alice Johnson", email: "alice@example.com", role: "Admin" },
  { id: 2, name: "Bob Smith", email: "bob@example.com", role: "Editor" },
  { id: 3, name: "Carol Williams", email: "carol@example.com", role: "Viewer" },
];

let users = JSON.parse(JSON.stringify(seedUsers));

const delay = (ms = 600) => new Promise((r) => setTimeout(r, ms));

export async function fetchUsers() {
  await delay();
  return JSON.parse(JSON.stringify(users));
}

export async function createUser(payload) {
  await delay(400);

  const duplicate = users.find(
    (u) => u.email.toLowerCase() === payload.email.toLowerCase()
  );
  if (duplicate) {
    throw new Error("A user with this email already exists.");
  }

  const newUser = { id: nextId++, ...payload };
  users.push(newUser);
  return JSON.parse(JSON.stringify(newUser));
}
