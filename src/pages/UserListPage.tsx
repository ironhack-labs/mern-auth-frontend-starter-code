import { useEffect } from "react";

function UserListPage() {
  const getData = async () => {
    // ... request to the backend to get the list of users
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div>
      <h1>Users</h1>
    </div>
  );
}

export default UserListPage;
