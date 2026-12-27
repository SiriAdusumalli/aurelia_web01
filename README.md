# Aurelia Residences

React + Framer Motion + Three.js + Lenis, built with Vite.

    npm install
    npm run dev      # local preview
    npm run build    # single-file site at dist/index.html

## Where to edit
- src/data.js       residences, places, menu
- src/theme.js      palette (also mirrored at the top of src/styles.css)
- src/sections/     one file per page section
- src/art/          drawn illustrations; swap these for real renders
- src/three/        3D tower and city map

## Replace before launch
All areas, floors, distances, progress figures and descriptions are sample content.
Add the sales gallery address in src/sections/Footer.jsx.
The call request form does not send anything yet: connect it in src/components/Modals.jsx.
