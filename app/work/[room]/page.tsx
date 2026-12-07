import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { RoomView } from "@/components/work/RoomView";
import { categoryLabels, projects, rooms } from "@/lib/content";

type RoomPageProps = { params: Promise<{ room: string }> };

export const generateStaticParams = () => rooms.map((r) => ({ room: r.id }));

export const generateMetadata = async ({ params }: RoomPageProps): Promise<Metadata> => {
  const { room: id } = await params;
  const room = rooms.find((r) => r.id === id);
  if (!room) return {};
  const title = `${room.title} ${room.accent} · Selected work`;
  const description = `${room.categories.map((c) => categoryLabels[c]).join(", ")} by Piyush Upadhyay.`;
  return { title, description, alternates: { canonical: `/work/${room.id}` }, openGraph: { title, description } };
};

const RoomContent = async ({ params }: RoomPageProps) => {
  const { room: id } = await params;
  const room = rooms.find((r) => r.id === id);
  if (!room) notFound();
  return <RoomView room={room} projects={projects} />;
};

export default function RoomPage({ params }: RoomPageProps) {
  return (
    <>
      <Nav base="/" />
      <main id="main" tabIndex={-1} className="relative isolate min-h-svh outline-none">
        <Suspense fallback={null}>
          <RoomContent params={params} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
