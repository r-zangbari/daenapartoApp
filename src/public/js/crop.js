let cropper;
const input = document.getElementById("imageInput");
const image = document.getElementById("preview");
const cropBtn = document.getElementById("cropConfirm");

input.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    image.src = reader.result;

    if (cropper) cropper.destroy();

    cropper = new Cropper(image, {
      aspectRatio: 1,
      viewMode: 1,
      dragMode: "move",
      autoCropArea: 1,
      responsive: true,
      background: false,
      zoomOnTouch: true,
      zoomOnWheel: false
    });
  };
  reader.readAsDataURL(file);
});


cropBtn.addEventListener("click", async () => {
  if (!cropper) {
    alert("عکسی انتخاب نشده");
    return;
  }

  // تبدیل crop به canvas
  const canvas = cropper.getCroppedCanvas({
    width: 300,
    height: 300
  });

  // تبدیل canvas به blob
  canvas.toBlob(async (blob) => {
    const formData = new FormData();
    formData.append("avatar", blob, "avatar.jpg");

    const res = await fetch("/profile/avatar", {
      method: "POST",
      body: formData
    });

    const data = await res.json();

    if (data.success) {
      image.src = data.avatar; // آپدیت عکس پروفایل
      alert("عکس ذخیره شد ✅");
    }
  }, "image/jpeg");
});
