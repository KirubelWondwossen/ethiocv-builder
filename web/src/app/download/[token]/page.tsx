export default async function DownloadPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;

  return (
    <main className="min-h-screen bg-background p-8 font-sans text-text">
      <h1 className="text-2xl font-bold text-primary-700">EthioCV</h1>
      <p className="mt-2 text-text-secondary">Download placeholder: {token}</p>
    </main>
  );
}
