import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "rgb(var(--color-bg))" }}>
      <SignIn />
    </div>
  );
}