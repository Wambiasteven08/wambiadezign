export const INTRO_STORAGE_KEY = 'wd-intro-seen';

/** Inline script: hides the welcome animation before first paint if it was already seen this session. */
export const introPrepaintScript = `try{if(sessionStorage.getItem('${INTRO_STORAGE_KEY}')||window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('intro-seen')}}catch(e){}`;
