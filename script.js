(function(){
  const FLAG = 'TDRGe2Nvb2tpZV9tYXN0ZXJ5XzIwMjV9';
  const COOKIE_NAME = 'ctf_flag';

  function b64(s){ return btoa(s); }
  function setFlagCookie(){
    // store base64-encoded flag in cookie, expires in 1 day
    const v = b64(FLAG);
    document.cookie = `${COOKIE_NAME}=${v}; path=/; max-age=${60*60*24}`;
    document.getElementById('status').textContent = 'Status: cookie set.';
  }

  function resetCookie(){
    document.cookie = `${COOKIE_NAME}=; path=/; max-age=0`;
    document.getElementById('status').textContent = 'Status: cookie cleared.';
  }

  document.getElementById('startBtn').addEventListener('click', setFlagCookie);
  document.getElementById('resetBtn').addEventListener('click', resetCookie);
  document.getElementById('hintBtn').addEventListener('click', () => {
    console.log('HINT: The value is base64 encoded — use atob().');
    document.getElementById('status').textContent = 'Status: hint printed to console.';
  });

  // automatic prepare so users can immediately search
  setFlagCookie();
})();
