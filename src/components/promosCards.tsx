"use client";

import { useEffect, useState } from "react";
import promosImg from '../../public/assets/promos/promos1.webp'
import promosImg2 from '../../public/assets/promos/promos2.webp'
import promosImg3 from '../../public/assets/promos/promos3.webp'
import Image from "next/image";

const STORAGE_KEY = "relode-popup-last-shown"

export default function PromosCards() {
  const [showPopup, setShowPopup] = useState(false);
  const COOLDOWN = 30 * 60 * 1000;

  useEffect(()=>{
    const checkPopup = ()=>{
      const lastShown = sessionStorage.getItem(STORAGE_KEY);

      if(!lastShown) {
        setShowPopup(true)
        sessionStorage.setItem(STORAGE_KEY, Date.now().toString());
        return;
      }

      const lastShownTime = Number(lastShown);
      const currentTime = Date.now();

      const timePassed = currentTime - lastShownTime;
      if(timePassed >= COOLDOWN){
        setShowPopup(true);
        sessionStorage.setItem(STORAGE_KEY, currentTime.toString());
      }
    }
    checkPopup();
  },[]);

  const handleClose = ()=>{
    setShowPopup(false);
  }

  if(!showPopup) return

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm ">
      <div className="relative w-full max-w-lg rounded-2xl shadow-2xl m-8 lg:m-0">

        <button
         onClick={handleClose}
          className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full 
          cursor-pointer bg-gray-100 text-gray-600 transition hover:bg-gray-200 hover:text-black opacity-60"
          aria-label="Close popup"
        >
          ✕
        </button>

        <div className=" text-center">
          <Image className="w-full rounded-2xl" src={promosImg3.src} alt="" width={400} height={400} ></Image>
        </div>
      </div>
    </div>
  );
}