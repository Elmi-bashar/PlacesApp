# PlacesApp

A React app for browsing places on a map and adding new ones.
Built by Elmi Bashar and Kairun for the Frontend Development course at Karelia University of Applied Sciences.

## Features

- **Linked list and map:** click a place in the list to highlight it and fly to it on the map, or click a marker to select it in the list.
- **Registration and login:** create an account or log in; the token is saved in `localStorage` so you stay logged in after a refresh.
- **Add a place (logged-in users only):** fill in a name and coordinates, or click the map to pick them. The place is sent with a token-protected `POST /api/places` request.

## Tech stack

- **Frontend:** React, TypeScript, Vite, react-leaflet (Leaflet + OpenStreetMap tiles)
- **Backend:** Express + TypeScript, MariaDB

## How to run

1. Start MariaDB with the `placesapp` database.
2. Start the backend: in the `server` folder, run `npm install` and then `npm run dev` (runs on http://localhost:3000).
3. In this folder, copy `.env.example` to `.env`. It sets `VITE_SERVER_URL` to the backend address.
4. Run `npm install`.
5. Run `npm run dev` and open http://localhost:5173.

## Rules for Devs

1. **Use what we practiced in class.** Build features with the tools and patterns from the course materials, since the goal is learning.
2. **Explain the code to each other.** Before merging, read each other's code and explain it using the correct terminology.
3. **Required tasks first.** Finish the assignment's required tasks before adding extras or polish.
4. **Communicate.** Say what you're working on, ask when you're stuck, and flag changes that affect the other person's code.
5. **Work step by step.** Do the assignment one section at a time, and test each step before moving on.
