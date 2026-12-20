// Confirmed public profile URLs. Add a Suno profile once its URL is confirmed.
// Leave an unconfirmed account as an empty string: it will not appear.
const SOCIAL_PROFILES = {
  bme: {
    YouTube: "https://www.youtube.com/@BermudezMusicEnt",
    Instagram: "https://www.instagram.com/bermudezmusicent/",
    X: "https://x.com/BermudezMusicEn"
  },
  sixense: {
    YouTube: "https://www.youtube.com/@sixensebme",
    Instagram: "https://www.instagram.com/sixensebme/",
    TikTok: "https://www.tiktok.com/@sixense2",
    X: "https://x.com/SIXENSEBME",
    Suno: ""
  }
};
for (const list of document.querySelectorAll("[data-socials]")) {
  const profiles = SOCIAL_PROFILES[list.dataset.socials] || {};
  for (const [label, value] of Object.entries(profiles)) {
    if (!value) continue;
    let url;
    try { url = new URL(value); } catch { continue; }
    if (url.protocol !== "https:") continue;
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = url.href;
    link.textContent = label;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    item.append(link);
    list.append(item);
  }
  if (list.children.length > 0) list.closest("[data-social-block]").hidden = false;
}
