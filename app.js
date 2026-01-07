const LINKS = {
  instagram: "https://www.instagram.com/xcoreprofitcenter?igsh=MW80cDFhazU2ZDdiaQ==",
  facebook: "https://www.facebook.com/share/17jjM3Z7Cg/?mibextid=wwXIfr",
  tiktok: "https://www.tiktok.com/@xcore.pro.fit.cen?_r=1&_t=ZS-92qhNjRT1yJ",
  drive: "https://drive.google.com/drive/folders/15o9fF93Wqor9I-5NDVreCeB1UmORJOLh"
};

const KIDS  = ["assets/Kids/Kids_01.jpg","assets/Kids/Kids_02.jpg","assets/Kids/Kids_03.jpg","assets/kids/kids.mp4"];
const TEENS = ["assets/Teens/Teens_01.jpg","assets/Teens/Teens_02.jpg","assets/Teens/Teens_03.jpg","assets/teens/teens.mp4"];

function openInstagram(){ window.open(LINKS.instagram, "_blank"); }
function openFacebook(){ window.open(LINKS.facebook, "_blank"); }
function openTikTok(){ window.open(LINKS.tiktok, "_blank"); }
function openDrive(){ window.open(LINKS.drive, "_blank"); }

function openWhatsApp(){
  const msg = encodeURIComponent("Hello, I am contacting you via the XCore Pro Fit Center app.");
  const phone = "96171070110";
  window.open(`https://wa.me/${phone}?text=${msg}`, "_blank");
}

function openMail(){
  const subject = encodeURIComponent("XCore Pro Fit Center");
  const body = encodeURIComponent("Hello, I am contacting you via the XCore Pro Fit Center app.");
  window.location.href = `mailto:info@xcoreprofitcenter.com?subject=${subject}&body=${body}`;
}

function openGallery(room){
  const gallery = document.getElementById("gallery");
  const grid = document.getElementById("grid");
  const title = document.getElementById("galleryTitle");
  grid.innerHTML = "";

  const isKids = (room === "kids");
  const items = isKids ? KIDS : TEENS;

  title.textContent = isKids ? "Kids Room" : "Teens Room";

 items.forEach(src => {
   if (src.endsWith(".mp4")) {
     const video = document.createElement("video");
     video.src = src;
     video.controls = true;
     video.playsInline = true;
     video.muted = true;
     video.className = "videoThumb";
     grid.appendChild(video);
   } else {
     const img = document.createElement("img");
     img.src = src;
     img.loading = "lazy";
     img.onclick = () => openViewer(src);
     grid.appendChild(img);
   }
 });

  gallery.classList.remove("hidden");
  gallery.scrollIntoView({behavior:"smooth", block:"start"});
}

function closeGallery(){
  document.getElementById("gallery").classList.add("hidden");
}

function openViewer(src){
  const viewer = document.getElementById("viewer");
  const img = document.getElementById("viewerImg");
  img.src = src;
  viewer.classList.remove("hidden");
}

function closeViewer(){
  document.getElementById("viewer").classList.add("hidden");
}

// PWA service worker
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(()=>{});
}