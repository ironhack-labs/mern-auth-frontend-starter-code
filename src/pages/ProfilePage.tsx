import { useEffect } from "react";

function ProfilePage() {
  const getData = async () => {
    // ... request to the backend to get the logged user profile
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div>
      <h1>Profile</h1>
    </div>
  );
}

export default ProfilePage;
