import { redirect } from "next/navigation";
import { INTAKE_OPEN } from "@/lib/intake";

export default function QuestionsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  if (!INTAKE_OPEN) redirect("/");
  return children;
}
