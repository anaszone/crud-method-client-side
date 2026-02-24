import "./App.css";
import Users from "./components/Users";
import { Suspense } from "react";

const userPromise = fetch("http://localhost:3000/users")
  .then((res) => res.json())
  .catch((error) => {
    console.error("Failed to fetch users:", error);
    return [];
  });

function App() {
  return (
    <>
      <h1>simple crud operation client</h1>
      <Suspense fallback={<p>Loading users...</p>}>
        <Users userPromise={userPromise}></Users>
      </Suspense>
    </>
  );
}

export default App;
