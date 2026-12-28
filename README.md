# StudySlot

A responsive, clickable React + Vite prototype for reserving individual library desks and group rooms. All names, spaces, times, and reservation activity are sample data for presentation; this is not a real booking service.

The first screen lets you choose one of three sample library locations. The selected location filters the spaces shown; each booking keeps its library and space names when you switch locations.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To make a production build, run `npm run build`.

## Demo controls and rules

- The clearly labelled demo clock starts at 13:50 on a sample day. Use **+10 min** to advance it or **Reset demo** to restore 13:50 and clear saved demo bookings.
- Bookings use 60-minute sample slots. A student can hold one Active or Checked-in booking at a time, and a space/time pair cannot have two valid bookings.
- Check-in opens at the later of the slot start and booking creation time, and closes 10 minutes later or at slot end, whichever comes first. Missed check-ins become No-show; checked-in bookings become Completed at slot end. Cancellation is available only before an Active booking starts.
- Demo bookings and the demo clock are stored in this browser's `localStorage` so a refresh keeps the current presentation state. They are not sent to a server, and clearing browser storage removes them. **Reset demo** clears both. No real account, database, camera, QR scan, or QR validation is connected.
- Each sample library includes a temporary reserved-space example tied to demo time; **Reset demo** returns to 13:50 and restores those examples.
- Staff screens, login, and outage simulation are part of the broader design but are outside this prototype.

## Source layout

- `src/main.jsx` mounts the app.
- `src/App.jsx` owns demo clock, filters, reservation actions, and browser storage.
- `src/data/spaces.js` contains sample spaces and 60-minute time slots.
- `src/components/` contains the reusable navigation icons, room illustrations, cards, booking list, and reservation/check-in dialogs.
- `src/styles/global.css` contains shared styles and responsive layouts.
