import { redirect } from "next/navigation";

export default function LegacyAssumptionsRedirect() {
  redirect("/evidence#equations");
}
