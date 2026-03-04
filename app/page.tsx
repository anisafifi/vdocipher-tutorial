import { videos } from "@/data/videos";
import { getClientIp } from "@/utils/getClientIp";
import { get } from "http";
import { headers } from "next/headers";
import Image from "next/image";



export default async function Home() {

  const headerlist = await headers();
  const ip = getClientIp(headerlist);

  const user = {
    id: "123",
    name: "Anis Afifi"
  }

  const video = videos[0].vdoCipherId;

  const res = await fetch(`https://dev.vdocipher.com/api/videos/${video}/otp`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Apisecret ${process.env.VDOCIPHER_API_KEY}`
      },
      body: JSON.stringify({
        ttl: 3600,
        annotate: JSON.stringify([{ 'type': 'rtext', 'text': ` ${user.name}`, 'alpha': '0.60', 'color': '0xFF0000', 'size': '15', 'interval': '5000', 'skip': '5000' }]),
        whitelisthref: "anisafifi.com",
        ipGeo: {"allow": ip},
        userId: user.id
      })

    });

  const { otp, playbackInfo } = await res.json();




  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">

        <iframe
          src={`https://player.vdocipher.com/v2/?otp=${otp}&playbackInfo=${playbackInfo}&player=yfs1bZsJV40Pr1SM`}
          style={{ border: 0, width: "720px", height: "405px" }}
          allow="encrypted-media"
          allowFullScreen
        ></iframe>

      </main>
    </div>
  );
}
