const api = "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"; // ضع توكن Hugging Face هنا
let inp = document.getElementById('inp');
let images = document.querySelector('.images');

const getImg = async () => {
  const res = await fetch(
    "https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-xl-base-1.0",
    {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${api}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ inputs: inp.value }) // Hugging Face يستخدم "inputs"
    }
  );

  // استرجاع الصورة كـ Blob
  const blob = await res.blob();
  const imgUrl = URL.createObjectURL(blob);

  // إنشاء عنصر صورة
  const img = document.createElement("img");
  img.src = imgUrl;
  img.style.width = "256px";
  img.style.margin = "10px";

  images.innerHTML = ""; // مسح الصور السابقة
  images.appendChild(img);
}