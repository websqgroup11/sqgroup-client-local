
import { DashboardPage } from "@/components/dashboard/dashboard-page";

export function generateStaticParams() {
  return [{ id: "1" }];
}

export default async function UserDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <DashboardPage
      title={`User ${id}`}
      description={`View and edit user ${id}.`}
    />
  );
}
