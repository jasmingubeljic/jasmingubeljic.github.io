import LogoutNotice from "@/components/Auth/LogoutNotice";

export const metadata = {
  title: "Logged out · Jasmin Gubeljić",
  robots: { index: false, follow: false },
};

export default function LogoutPage() {
  return (
    <>
      <h1>Logged out</h1>
      <LogoutNotice />
    </>
  );
}
