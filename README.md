# Lucky Desktop

A playable, XP-era browser desktop and orange-CD arcade tribute. No install, plug-ins, login, ads, or network game service. The web desktop is a simulation, not an operating system or virtual machine.

Open the orange **Top Flash Games** shortcut or **3D Pinball**. Desktop shortcuts use double-click or Enter; touch devices use a single tap. The arcade's games show their own controls. The Start menu and taskbar are functional, including restart and shutdown. On a fresh visit, click or press a key to allow desktop audio; modern browsers generally do not permit an audible boot before the first input.

## Run locally

```sh
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000/). Starting a local server is recommended, rather than opening `index.html` as a file, so desktop apps share the same origin and browser storage.

## What is authentic and what is recreated

- The historical launcher is **Top Flash Games 2007**, credited to **By Lucky** in [the executable's archived metadata](https://gridinsoft.com/online-virus-scanner/id/b33a0ee1b0fbfe25f892d9a961901a22cd2396a66295317282c00f8b75520f80). This build does not include, execute, or recommend that executable.
- The built-in arcade games are native browser originals inspired by the period and [players' recollections](https://www.reddit.com/r/NepalSocial/comments/1lkwo4f/), not copies of the SWFs or claims about the exact disc roster. Some actual Flash-era titles link out from About to their creators' pages.
- The shell, pinball table, sounds, and hill wallpaper are recreations. They are not Microsoft or Maxis software or assets. **Display and Sounds** lets you select your own wallpaper and WAV/audio files, stored locally in this browser.
- Windows XP, Space Cadet, and the Lucky collection are referenced for identification. This independent fan project is not affiliated with their creators.
