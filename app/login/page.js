"use client";

import { signIn, useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const { data: session } = useSession();
  const router = useRouter();
  const [seconds, setSeconds] = useState(5);

  useEffect(() => {
    if (session) {
      const interval = setInterval(() => {
        setSeconds((prev) => prev - 1);
      }, 1000);

      const timeout = setTimeout(() => {
        router.push("/dashboard");
      }, 5000);

      return () => {
        clearInterval(interval);
        clearTimeout(timeout);
      };
    }
  }, [session, router]);

  if (session) {
    return (
      <div style={styles.container}>
        <h2>Already logged in</h2>
        <p>Redirecting you in {seconds}</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1>Login Page</h1>
      <button onClick={() => signIn("google")} style={styles.button}>
        Login with Google
      </button>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  button: {
    padding: "10px 20px",
    background: "black",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
};