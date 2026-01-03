import { useAuth } from "../context/AuthContext";

export default function UserProfile() {
  const { user } = useAuth();
  return (
    <div>
      <h2>{user.username}</h2>
      <p>Logged in at: {user.loginDate.toString()}</p>
    </div>
  );
}
