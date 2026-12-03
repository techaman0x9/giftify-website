import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GIFTIFY – Gift Beyond Imagination" },
      { name: "description", content: "Immersive 3D gift websites for birthdays, anniversaries and love proposals." },
    ],
  }),
  component: Index,
});

// The whole 3D experience lives in the standalone file public/giftify.html.
function Index() {
  return (
    <iframe
      src="/giftify.html"
      title="GIFTIFY 3D experience"
      className="fixed inset-0 h-screen w-screen border-0"
      allow="fullscreen"
    />
  );
}
