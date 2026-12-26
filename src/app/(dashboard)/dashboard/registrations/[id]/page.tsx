
export function generateStaticParams() {
  return [{ id: "1" }];
}

export default function RegistrationDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div>
      Registration Details
    </div>
  );
}