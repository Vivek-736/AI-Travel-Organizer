import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center gap-6 p-24">
      <h1>Welcome to VagaBond</h1>
      <p>Your personal AI travel assistant</p>
      <Image
        src="/favicon.png"
        alt="Travel"
        width={100}
        height={100}
      />
    </main>
  );
}