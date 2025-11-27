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


export const getNameUser = ( name , callback )=>{
    const dataUser = users.find((user) => user.name === name);
    if (!dataUser) {
        return callback(`Name User not found with id ${name}`);
    }
    return callback(null, dataUser);

}