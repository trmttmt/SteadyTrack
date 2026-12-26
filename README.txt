SteadyTrack PWA

Deploy all files in this folder together to an HTTPS static web host (e.g. GitHub Pages). The app is served from index.html. Do not open the HTML directly from disk for PWA installation.

Android: open the HTTPS URL in Chrome, then use Install app / Add to Home screen in the browser menu.
iPhone/iPad: open the HTTPS URL in Safari, tap Share > Add to Home Screen, then confirm.

Open the hosted app once online and allow the service worker to finish caching before testing offline. Localhost also supports service workers for development.

Data is stored in localStorage per browser/origin. It does not sync between devices. Export a backup from the old app and import it into the hosted app if needed. Browser data clearing can erase habits. Theme follows the system until manually toggled, then remembers the manual choice.

When updating the app, change the service worker cache version and clean up older caches for this app as appropriate.
