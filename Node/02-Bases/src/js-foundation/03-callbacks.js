const users = [
  {
    id: 1,
    name: "juan camilo",
  },
  {
    id: 2,
    name: "juan",
  },
  {
    id: 3,
    name: "beltran",
  },
  {
    id: 4,
    name: "pipe",
  },
  {
    id: 5,
    name: "sebastian",
  },
];

export function getUserById(id, callback) {
  const dataUser = users.find((user) => user.id === id);

  if (!dataUser) {
    return callback(`User not found with id ${id}`);
  }

  return callback(null, dataUser);
}


