import { fetchUsers } from "./userUtil";
import { UsersClient } from "../components/UserListWithIcons";

export default async function UsersPage() {
  const users = await fetchUsers(); 
  return <UsersClient initialUsers={users} />;
}