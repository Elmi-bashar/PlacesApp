# Peer Review – Phase 3

**Our team:** Elmi Bashar, Kairun Kaeobamrung – PlacesApp
**Reviewed team:** Min and Sasha – places-app-main-MinSasha
**Date:** 14.12.2026

## What our project does better

1. A newly added place shows up at the top of the list, because places are sorted newest first, so you can see your new place right away.
2. The code is better organised: it's split into feature folders and the API calls have their own helper files. Login is handled in one place too, since an expired session goes through `handleUnauthorized()`, which logs the user out and opens the login popup.

## What their project does better

1. The places menu opens and closes with a smooth animation.
2. Request handling is better: the buttons show a loading state and are disabled while a request is running, which prevents double submits.