
export async function fetchUsers() {
  const respnse = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await respnse.json();

  return users;
}




