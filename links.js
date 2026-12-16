// ===============================================================
//  Senada Productions website: music links
//  Paste each link between the quotes once it exists, then save.
//  Leave a link as "" and the site shows "soon" for it.
//  Spotify, YouTube and Instagram links play inside the website.
// ===============================================================
window.SENADA_LINKS = {
  oswin: {
    spotify: "",        // Oswin's Spotify artist profile, e.g. https://open.spotify.com/artist/...
    appleMusic: "",     // Apple Music artist page
    youtubeMusic: "",   // YouTube Music artist page
    presave: "",        // pre-save / smart link (DistroKid HyperFollow) for Thankful (from the distributor)
    musicVideo: "",     // official music video on YouTube (from 18 Dec)
    youtubeChannel: "",
    tiktok: "",
    facebook: "",
    whatsapp: ""        // WhatsApp link for bookings (Reservation button), e.g. https://wa.me/62xxxxxxxxxx
  },
  // One entry per song in the "Records" list. The first link that is filled in is played:
  // Spotify first, then YouTube, then Instagram.
  tracks: {
    "thankful":          { spotify: "", youtube: "", instagram: "" },
    "greatest-gift":     { spotify: "", youtube: "", instagram: "" },
    "funiculi-funicula": { spotify: "", youtube: "", instagram: "https://www.instagram.com/p/DdEZF3Su-uE/" },
    "all-i-ask-of-you":  { spotify: "", youtube: "", instagram: "https://www.instagram.com/p/Dfw2eVMPNBv/" },
    "nessun-dorma":      { spotify: "", youtube: "", instagram: "https://www.instagram.com/p/DKtNUefBngU/" }
  }
};
