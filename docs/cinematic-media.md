# Cinematic media delivery

All 16 tools have local interactive demonstrations. The optional film layer is implemented, but `WISE_TOOL_FILMS` is intentionally empty: no verified playable MP4 assets are present. Do not label the existing animated photo backgrounds as real commercial video.

Use self-hosted, rights-reviewed short muted MP4 clips in `web/media/showcases/` and register exact tool names in `WISE_TOOL_FILMS` (e.g. `Videos: '/media/showcases/videos.mp4'`). Compress for mobile, verify playback and poster fallback on Android, and test pause, replay, close, reduced motion and data saver. Do not use footage implying that a depicted person endorses WISE AI. No media upload, paid generation or new service is required for the fallback UI.

Potential stock sources for review (not yet downloaded or uploaded):
- Developer Workspace: Pavel Danilyuk, https://www.pexels.com/video/a-person-busy-working-on-his-laptop-5495890/
- Videos / UGC: Hanna Pad, https://www.pexels.com/video/a-vlogger-recording-a-video-while-showing-a-cosmetic-product-12433101/
- Image / camera production: Gustavo Fring, https://www.pexels.com/video/close-up-of-a-digital-camera-recording-a-video-8779927/
- License: https://www.pexels.com/license/

The sources were identified, but file downloads could not be verified in the available environment. Do not use unverified direct CDN paths. Existing backgrounds remain illustrative. Real production deployment and browser testing are separate prerequisites.
