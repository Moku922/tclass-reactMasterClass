import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <div className="p-8">
      <h1 className="md;text-4xl text-3xl font-bold">React MasterClass</h1>
      <p className="text-ms mt-2 text-gray-500">
        Practice writting code by hand, Carafted at T-Class.
      </p>
    </div>
  );
}
