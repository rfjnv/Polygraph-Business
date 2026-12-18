// Printed URLs open the lightweight contact pages without the storefront or its chat.
if (/^\/qr(?:\/(?:pps|basys))?\/?$/.test(window.location.pathname)) {
  import('./qr.css')
  import('./qr.js')
} else {
  import('./main.tsx')
}

