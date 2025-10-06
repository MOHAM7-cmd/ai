import fetch from "node-fetch";
import fs from "fs";

const api = "hf_your_token_here"; 

async function getImg() {
  const res = await fetch(
    "https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-xl-base-1.0",
    {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${api}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ inputs: "A futuristic city skyline at sunset" })
    }
  );

  if (!res.ok) {
    console.error("Error:", res.status, await res.text());
    return;
  }

  const buffer = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync("output.png", buffer);
  console.log("✅ Image saved as output.png");
}

getImg();
