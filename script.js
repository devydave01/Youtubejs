"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const menuBtn = document.getElementById("menu-btn");
  const filterChips = document.querySelectorAll(".filter-chip");
  const videoContainer = document.getElementById("video-grid");

  if (menuBtn) {
    menuBtn.addEventListener("click", () => {
      body.classList.toggle("sidebar-collapsed");
    });
  }

  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      filterChips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
    });
  });

  const videos = [
    {
      title: "Worth of My Praise",
      channel: "dunsin oyekan",
      views: "12M views",
      time: "2 years ago",
      videoSrc: "Worthy of My Praise.mp4",
      channelPic: "pro.jpg",
    },
    {
      title: "Have I Not Said",
      channel: "CreedTheDev",
      views: "800k views",
      time: "1 week ago",
      videoSrc: "Have i not said.mp4",
      channelPic: "pro.jpg",
    },
    {
      title: "Emperor of the univers",
      channel: "Sinach",
      views: "22K views",
      time: "5 days ago",
      videoSrc: "Emperor of the Universe.mp4",
      channelPic: "pro.jpg",
    },
    {
      title: "Holy Ghost fire",
      channel: "OMah lay",
      views: "22M views",
      time: "5 years ago",
      videoSrc: "Holy Ghost Fire.mp4",
      channelPic: "pro.jpg",
    },
    {
      title: "Ommema",
      channel: "Sinach",
      views: "22K views",
      time: "5 days ago",
      videoSrc: "Omemma.mp4",
      channelPic: "pro.jpg",
    },
    {
      title: "Favour Surronds",
      channel: "Oyor",
      views: "22K views",
      time: "5 days ago",
      videoSrc: "Favour.mp4",
      channelPic: "pro.jpg",
    }
  ];

  let currentVideo = null;

  function Videos() {
    if (!videoContainer) return;

    videos.forEach(videoData => {
      const card = document.createElement("div");
      card.className = "video-card";

      card.innerHTML = `
        <div class="thumbnail">
          <video class="thumb-img" muted loop preload="metadata">
            <source src="${videoData.videoSrc}#t=0.001" type="video/mp4">
          </video>
          <button class="mute-btn"><i class='bx bx-volume-mute'></i></button>
        </div>
        <div class="video-info">
          <img src="${videoData.channelPic}" class="channel-avatar" alt="Channel Avatar" />
          <div class="video-text">
            <h3 class="video-title">${videoData.title}</h3>
            <p class="channel-name">${videoData.channel} <i class='bx bxs-check-circle verified-icon'></i></p>
            <p class="video-meta">${videoData.views} • ${videoData.time}</p>
          </div>
          <button class="more-btn"><i class='bx bx-dots-vertical-rounded'></i></button>
        </div>
      `;

      const videoElement = card.querySelector("video");
      const muteBtn = card.querySelector(".mute-btn");
      const muteIcon = muteBtn.querySelector("i");

      
      muteBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        videoElement.muted = !videoElement.muted;
        if (videoElement.muted) {
          muteIcon.className = "bx bx-volume-mute";
        } else {
          muteIcon.className = "bx bx-volume-full";
        }
      });

      card.addEventListener("mouseenter", () => {
        if (currentVideo && currentVideo !== videoElement) {
          currentVideo.pause();
          currentVideo.currentTime = 0;
        }
        currentVideo = videoElement;
      
  
     const autoplay= videoElement.play();

if (autoplay) {
  autoplay.catch((error) => {
    console.log("Error:", error);
  });
    }
      });

      card.addEventListener("mouseleave", () => {
        videoElement.pause();
        videoElement.currentTime = 0;
      });

      videoContainer.appendChild(card);
    });
  }

  Videos();
});
