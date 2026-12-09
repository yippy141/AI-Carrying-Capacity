import { notFound, redirect } from "next/navigation";

type CountryPageProps = {
  params: Promise<{
    iso: string;
  }>;
};

export default async function CountryPage({ params }: CountryPageProps) {
  const { iso } = await params;
  const normalized = iso.trim().toUpperCase();

  if (normalized === "US" || normalized === "USA") {
    redirect("/model?v=2.1&actor=US");
  }
  if (normalized === "CN" || normalized === "CHN") {
    redirect("/model?v=2.1&actor=CN");
  }

  notFound();
}
