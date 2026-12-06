/* Plain module (no 'use client'), so the root layout can import the script text.
   Add it to app/layout.tsx with next/script, strategy="beforeInteractive":
   returning visitors in the same session never see the intro overlay. */
export const INTRO_STORAGE_KEY = 'rossidev:intro-seen';
export const INTRO_BOOT_SCRIPT = `try{if(sessionStorage.getItem('${INTRO_STORAGE_KEY}')){document.documentElement.dataset.intro='skip'}}catch(e){}`;
