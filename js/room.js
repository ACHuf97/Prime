// ===== AFAS Hotel - Room System (AFAS Clubhuis Edition) =====

const Room = (() => {
    const rooms = [
        {
            id: 'lobby',
            name: 'Ontvangsthal',
            desc: 'De indrukwekkende entree van het AFAS Clubhuis',
            cols: 18,
            rows: 14,
            floorColor: '#d4c5a9',
            strokeColor: '#c4b599',
            wallColor: '#e8e0d0',
            floorPattern: 'tiles',
            glassWalls: true,
            skyline: true,
            lights: [
                { col: 4, row: 4, radius: 80 },
                { col: 12, row: 4, radius: 80 },
                { col: 8, row: 8, radius: 100 },
            ],
            furniture: [
                // Reception area
                { type: 'afaslogo', col: 8, row: 1 },
                { type: 'loungechair', col: 3, row: 3 },
                { type: 'loungechair', col: 5, row: 3 },
                { type: 'table', col: 4, row: 4 },
                { type: 'couch', col: 3, row: 6 },
                { type: 'couch', col: 5, row: 6 },
                { type: 'table', col: 4, row: 7 },
                // Plants along walls
                { type: 'bigtree', col: 0, row: 0 },
                { type: 'bigtree', col: 0, row: 6 },
                { type: 'bigtree', col: 0, row: 12 },
                { type: 'plant', col: 16, row: 1 },
                { type: 'plant', col: 14, row: 1 },
                // Lounge right
                { type: 'beanbag', col: 12, row: 5 },
                { type: 'beanbag', col: 14, row: 5 },
                { type: 'beanbag', col: 13, row: 6 },
                { type: 'table', col: 13, row: 5 },
                // Coffee
                { type: 'coffee', col: 16, row: 3 },
                { type: 'lamp', col: 1, row: 3 },
                { type: 'lamp', col: 16, row: 8 },
            ]
        },
        {
            id: 'kantoor',
            name: 'Open Kantoor',
            desc: 'Moderne werkplekken met zit-sta bureaus',
            cols: 18,
            rows: 12,
            floorColor: '#c8bda8',
            strokeColor: '#b8ad98',
            wallColor: '#ddd5c5',
            floorPattern: 'wood',
            glassWalls: true,
            skyline: true,
            lights: [
                { col: 4, row: 3, radius: 70 },
                { col: 10, row: 3, radius: 70 },
                { col: 4, row: 7, radius: 70 },
                { col: 10, row: 7, radius: 70 },
            ],
            furniture: [
                // Row 1 - standing desks
                { type: 'standdesk', col: 2, row: 2 },
                { type: 'standdesk', col: 4, row: 2 },
                { type: 'standdesk', col: 6, row: 2 },
                // Row 2 - regular desks
                { type: 'desk', col: 2, row: 5 },
                { type: 'chair', col: 2, row: 6 },
                { type: 'desk', col: 4, row: 5 },
                { type: 'chair', col: 4, row: 6 },
                { type: 'desk', col: 6, row: 5 },
                { type: 'chair', col: 6, row: 6 },
                // Row 3
                { type: 'desk', col: 10, row: 2 },
                { type: 'chair', col: 10, row: 3 },
                { type: 'desk', col: 12, row: 2 },
                { type: 'chair', col: 12, row: 3 },
                { type: 'standdesk', col: 14, row: 2 },
                { type: 'desk', col: 10, row: 5 },
                { type: 'chair', col: 10, row: 6 },
                { type: 'desk', col: 12, row: 5 },
                { type: 'chair', col: 12, row: 6 },
                // Printer corner
                { type: 'printer', col: 16, row: 1 },
                { type: 'printer', col: 16, row: 3 },
                // Plants
                { type: 'plant', col: 0, row: 0 },
                { type: 'bigtree', col: 8, row: 4 },
                { type: 'plant', col: 0, row: 10 },
                { type: 'plant', col: 16, row: 10 },
            ]
        },
        {
            id: 'vergaderzaal',
            name: 'Vergaderzaal',
            desc: 'Glazen vergaderruimte voor meetings en brainstorms',
            cols: 12,
            rows: 12,
            floorColor: '#ccc5b8',
            strokeColor: '#bcb5a8',
            wallColor: '#e0d8c8',
            floorPattern: 'carpet',
            glassWalls: true,
            skyline: false,
            lights: [
                { col: 5, row: 5, radius: 100, color: 'rgba(255,240,200,0.08)' },
            ],
            furniture: [
                // Large meeting table
                { type: 'dining', col: 4, row: 4 },
                { type: 'dining', col: 5, row: 4 },
                { type: 'dining', col: 6, row: 4 },
                { type: 'dining', col: 4, row: 5 },
                { type: 'dining', col: 5, row: 5 },
                { type: 'dining', col: 6, row: 5 },
                // Chairs around table
                { type: 'chair', col: 3, row: 4 },
                { type: 'chair', col: 3, row: 5 },
                { type: 'chair', col: 7, row: 4 },
                { type: 'chair', col: 7, row: 5 },
                { type: 'chair', col: 4, row: 3 },
                { type: 'chair', col: 6, row: 3 },
                { type: 'chair', col: 4, row: 6 },
                { type: 'chair', col: 6, row: 6 },
                // Presentation
                { type: 'whiteboard', col: 1, row: 1 },
                { type: 'beamer', col: 5, row: 1 },
                { type: 'plant', col: 10, row: 0 },
                { type: 'plant', col: 0, row: 10 },
            ]
        },
        {
            id: 'kantine',
            name: 'Restaurant',
            desc: 'Het AFAS bedrijfsrestaurant met vers eten',
            cols: 16,
            rows: 14,
            floorColor: '#d8cdb5',
            strokeColor: '#c8bda5',
            wallColor: '#e5ddd0',
            floorPattern: 'tiles',
            glassWalls: false,
            skyline: true,
            lights: [
                { col: 4, row: 4, radius: 60 },
                { col: 10, row: 4, radius: 60 },
                { col: 4, row: 9, radius: 60 },
                { col: 10, row: 9, radius: 60 },
            ],
            furniture: [
                // Dining tables
                { type: 'dining', col: 3, row: 3 },
                { type: 'chair', col: 2, row: 3 },
                { type: 'chair', col: 4, row: 3 },
                { type: 'dining', col: 7, row: 3 },
                { type: 'chair', col: 6, row: 3 },
                { type: 'chair', col: 8, row: 3 },
                { type: 'dining', col: 11, row: 3 },
                { type: 'chair', col: 10, row: 3 },
                { type: 'chair', col: 12, row: 3 },
                // Row 2
                { type: 'dining', col: 3, row: 7 },
                { type: 'chair', col: 2, row: 7 },
                { type: 'chair', col: 4, row: 7 },
                { type: 'dining', col: 7, row: 7 },
                { type: 'chair', col: 6, row: 7 },
                { type: 'chair', col: 8, row: 7 },
                // Piano area with Jan Vayne
                { type: 'grandpiano', col: 12, row: 9 },
                { type: 'lamp', col: 14, row: 8 },
                { type: 'spotlight', col: 11, row: 8 },
                // Bar area
                { type: 'snackbar', col: 13, row: 1 },
                { type: 'barstool', col: 12, row: 2 },
                { type: 'barstool', col: 13, row: 2 },
                { type: 'barstool', col: 14, row: 2 },
                // Plants
                { type: 'bigtree', col: 0, row: 0 },
                { type: 'plant', col: 14, row: 12 },
                { type: 'plant', col: 0, row: 12 },
                // Lounge
                { type: 'couch', col: 3, row: 10 },
                { type: 'couch', col: 5, row: 10 },
                { type: 'table', col: 4, row: 11 },
                { type: 'lamp', col: 1, row: 10 },
            ],
            // Special NPC for this room
            specialNPCs: [
                { name: 'Jan Vayne', color: '#6a5a4a', col: 13, row: 9, longHair: true, sweater: true, atPiano: true }
            ]
        },
        {
            id: 'dakterras',
            name: 'Dakterras',
            desc: 'Buitenterras met uitzicht over Leusden',
            cols: 14,
            rows: 14,
            floorColor: '#8a9a7a',
            strokeColor: '#7a8a6a',
            wallColor: '#6a7a5a',
            floorPattern: 'grass',
            glassWalls: false,
            skyline: true,
            lights: [
                { col: 3, row: 3, radius: 60, color: 'rgba(255,240,180,0.04)' },
                { col: 10, row: 10, radius: 60, color: 'rgba(255,240,180,0.04)' },
            ],
            furniture: [
                // Lounge area
                { type: 'loungechair', col: 3, row: 3 },
                { type: 'loungechair', col: 5, row: 3 },
                { type: 'table', col: 4, row: 4 },
                { type: 'loungechair', col: 3, row: 5 },
                { type: 'loungechair', col: 5, row: 5 },
                { type: 'beanbag', col: 9, row: 3 },
                { type: 'beanbag', col: 10, row: 4 },
                { type: 'beanbag', col: 11, row: 3 },
                // Plants & trees everywhere
                { type: 'bigtree', col: 0, row: 0 },
                { type: 'bigtree', col: 12, row: 0 },
                { type: 'bigtree', col: 0, row: 12 },
                { type: 'bigtree', col: 12, row: 12 },
                { type: 'plant', col: 6, row: 0 },
                { type: 'plant', col: 0, row: 6 },
                { type: 'plant', col: 12, row: 6 },
                { type: 'plant', col: 6, row: 12 },
                // Lamp posts
                { type: 'lamp', col: 2, row: 1 },
                { type: 'lamp', col: 11, row: 11 },
            ]
        },
        {
            id: 'experience',
            name: 'Experience Center',
            desc: 'Ontdek de wereld van AFAS Software',
            cols: 14,
            rows: 12,
            floorColor: '#2a2a3a',
            strokeColor: '#3a3a4a',
            wallColor: '#1a1a2a',
            floorPattern: 'concrete',
            glassWalls: true,
            skyline: false,
            lights: [
                { col: 3, row: 3, radius: 50, color: 'rgba(0,166,81,0.06)' },
                { col: 10, row: 3, radius: 50, color: 'rgba(0,166,81,0.06)' },
                { col: 6, row: 8, radius: 80, color: 'rgba(0,120,212,0.05)' },
            ],
            furniture: [
                // Displays
                { type: 'bigscreen', col: 3, row: 1 },
                { type: 'bigscreen', col: 7, row: 1 },
                { type: 'bigscreen', col: 11, row: 1 },
                // Interactive area
                { type: 'gameconsole', col: 3, row: 4 },
                { type: 'gameconsole', col: 5, row: 4 },
                // AFAS branding
                { type: 'afaslogo', col: 7, row: 5 },
                // Loungehoek
                { type: 'beanbag', col: 10, row: 6 },
                { type: 'beanbag', col: 11, row: 7 },
                { type: 'couch', col: 9, row: 8 },
                { type: 'table', col: 10, row: 8 },
                // Plants
                { type: 'plant', col: 0, row: 0 },
                { type: 'plant', col: 12, row: 0 },
                { type: 'bigtree', col: 0, row: 10 },
                // Spotlights
                { type: 'spotlight', col: 2, row: 2 },
                { type: 'spotlight', col: 12, row: 2 },
            ]
        },
        {
            id: 'fitness',
            name: 'Fitness & Sport',
            desc: 'Stay fit bij het AFAS Clubhuis',
            cols: 14,
            rows: 10,
            floorColor: '#3a3a4a',
            strokeColor: '#4a4a5a',
            wallColor: '#2a2a3a',
            floorPattern: 'concrete',
            glassWalls: true,
            skyline: false,
            lights: [
                { col: 4, row: 3, radius: 60, color: 'rgba(255,255,255,0.04)' },
                { col: 10, row: 5, radius: 60, color: 'rgba(255,255,255,0.04)' },
            ],
            furniture: [
                // Treadmills
                { type: 'treadmill', col: 2, row: 2 },
                { type: 'treadmill', col: 4, row: 2 },
                { type: 'treadmill', col: 6, row: 2 },
                // Fun area
                { type: 'foosball', col: 10, row: 3 },
                { type: 'gameconsole', col: 10, row: 6 },
                // Lounge
                { type: 'beanbag', col: 2, row: 7 },
                { type: 'beanbag', col: 4, row: 7 },
                { type: 'table', col: 3, row: 8 },
                // Water / drinks
                { type: 'coffee', col: 12, row: 1 },
                // Plants
                { type: 'plant', col: 0, row: 0 },
                { type: 'plant', col: 12, row: 8 },
                { type: 'bigtree', col: 8, row: 5 },
            ]
        },
        {
            id: 'bioscoop',
            name: 'Bioscoop / Theater',
            desc: 'De AFAS theater voor presentaties en films',
            cols: 16,
            rows: 16,
            floorColor: '#2a1a1a',
            strokeColor: '#3a2a2a',
            wallColor: '#1a0d0d',
            floorPattern: 'carpet',
            glassWalls: false,
            skyline: false,
            lights: [
                { col: 7, row: 2, radius: 140, color: 'rgba(50,120,200,0.05)' },
                { col: 7, row: 8, radius: 80, color: 'rgba(255,215,0,0.03)' },
            ],
            furniture: [
                // IMAX Screen (center of back wall)
                { type: 'imaxscreen', col: 7, row: 1 },
                // Spotlights framing the screen
                { type: 'spotlight', col: 2, row: 0 },
                { type: 'spotlight', col: 5, row: 0 },
                { type: 'spotlight', col: 9, row: 0 },
                { type: 'spotlight', col: 12, row: 0 },
                // Row 1 seats (front)
                { type: 'theaterseat', col: 4, row: 5 },
                { type: 'theaterseat', col: 5, row: 5 },
                { type: 'theaterseat', col: 6, row: 5 },
                { type: 'theaterseat', col: 7, row: 5 },
                { type: 'theaterseat', col: 8, row: 5 },
                { type: 'theaterseat', col: 9, row: 5 },
                { type: 'theaterseat', col: 10, row: 5 },
                // Row 2 seats
                { type: 'theaterseat', col: 3, row: 7 },
                { type: 'theaterseat', col: 4, row: 7 },
                { type: 'theaterseat', col: 5, row: 7 },
                { type: 'theaterseat', col: 6, row: 7 },
                { type: 'theaterseat', col: 7, row: 7 },
                { type: 'theaterseat', col: 8, row: 7 },
                { type: 'theaterseat', col: 9, row: 7 },
                { type: 'theaterseat', col: 10, row: 7 },
                { type: 'theaterseat', col: 11, row: 7 },
                // Row 3 seats
                { type: 'theaterseat', col: 3, row: 9 },
                { type: 'theaterseat', col: 4, row: 9 },
                { type: 'theaterseat', col: 5, row: 9 },
                { type: 'theaterseat', col: 6, row: 9 },
                { type: 'theaterseat', col: 7, row: 9 },
                { type: 'theaterseat', col: 8, row: 9 },
                { type: 'theaterseat', col: 9, row: 9 },
                { type: 'theaterseat', col: 10, row: 9 },
                { type: 'theaterseat', col: 11, row: 9 },
                // Row 4 (back, premium couches)
                { type: 'couch', col: 4, row: 11 },
                { type: 'couch', col: 6, row: 11 },
                { type: 'couch', col: 8, row: 11 },
                { type: 'couch', col: 10, row: 11 },
                // Snack corner
                { type: 'snackbar', col: 14, row: 14 },
                { type: 'barstool', col: 13, row: 14 },
            ]
        },
        {
            id: 'barista',
            name: 'Barista Bar',
            desc: 'De koffiebar — het hart van het Clubhuis',
            cols: 12,
            rows: 10,
            floorColor: '#c0a882',
            strokeColor: '#b09872',
            wallColor: '#d8c8a8',
            floorPattern: 'wood',
            glassWalls: false,
            skyline: true,
            lights: [
                { col: 5, row: 2, radius: 70, color: 'rgba(255,200,100,0.06)' },
                { col: 5, row: 6, radius: 50, color: 'rgba(255,220,150,0.04)' },
            ],
            furniture: [
                // Bar counter
                { type: 'coffee', col: 2, row: 1 },
                { type: 'coffee', col: 4, row: 1 },
                { type: 'snackbar', col: 6, row: 1 },
                // Bar stools
                { type: 'barstool', col: 2, row: 2 },
                { type: 'barstool', col: 3, row: 2 },
                { type: 'barstool', col: 4, row: 2 },
                { type: 'barstool', col: 5, row: 2 },
                { type: 'barstool', col: 6, row: 2 },
                // Seating area
                { type: 'loungechair', col: 2, row: 5 },
                { type: 'loungechair', col: 4, row: 5 },
                { type: 'table', col: 3, row: 6 },
                { type: 'couch', col: 8, row: 4 },
                { type: 'couch', col: 8, row: 6 },
                { type: 'table', col: 9, row: 5 },
                // Decor
                { type: 'plant', col: 0, row: 0 },
                { type: 'plant', col: 10, row: 0 },
                { type: 'plant', col: 0, row: 8 },
                { type: 'bigtree', col: 10, row: 8 },
                { type: 'lamp', col: 1, row: 4 },
                { type: 'lamp', col: 10, row: 4 },
                { type: 'afaslogo', col: 8, row: 1 },
            ]
        },
        {
            id: 'tuin',
            name: 'AFAS Tuin',
            desc: 'De beeldentuin met kunst, water en natuur',
            cols: 20,
            rows: 18,
            floorColor: '#6a8a5a',
            strokeColor: '#5a7a4a',
            wallColor: '#4a6a3a',
            floorPattern: 'grass',
            glassWalls: false,
            skyline: true,
            lights: [
                { col: 10, row: 5, radius: 90, color: 'rgba(255,240,180,0.04)' },
                { col: 5, row: 10, radius: 70, color: 'rgba(0,166,81,0.04)' },
                { col: 14, row: 12, radius: 70, color: 'rgba(100,150,255,0.03)' },
            ],
            furniture: [
                // ---- Central fountain ----
                { type: 'fountain', col: 9, row: 8 },
                // Garden paths leading to fountain
                { type: 'gardenpath', col: 9, row: 5 },
                { type: 'gardenpath', col: 9, row: 6 },
                { type: 'gardenpath', col: 9, row: 7 },
                { type: 'gardenpath', col: 9, row: 9 },
                { type: 'gardenpath', col: 9, row: 10 },
                { type: 'gardenpath', col: 9, row: 11 },
                { type: 'gardenpath', col: 6, row: 8 },
                { type: 'gardenpath', col: 7, row: 8 },
                { type: 'gardenpath', col: 8, row: 8 },
                { type: 'gardenpath', col: 10, row: 8 },
                { type: 'gardenpath', col: 11, row: 8 },
                { type: 'gardenpath', col: 12, row: 8 },
                // ---- Sculptures ----
                { type: 'sculpture', col: 4, row: 4 },
                { type: 'sculpture', col: 14, row: 4 },
                { type: 'sculpture', col: 4, row: 13 },
                { type: 'sculpture', col: 14, row: 13 },
                // ---- AFAS Art pieces ----
                { type: 'afasart', col: 2, row: 1 },
                { type: 'afasart', col: 17, row: 1 },
                // ---- Light installations ----
                { type: 'lightart', col: 7, row: 3 },
                { type: 'lightart', col: 12, row: 3 },
                { type: 'lightart', col: 7, row: 13 },
                { type: 'lightart', col: 12, row: 13 },
                // ---- Pond ----
                { type: 'pond', col: 3, row: 9 },
                { type: 'pond', col: 16, row: 6 },
                // ---- Hedges (borders) ----
                { type: 'hedge', col: 0, row: 2 },
                { type: 'hedge', col: 0, row: 4 },
                { type: 'hedge', col: 0, row: 6 },
                { type: 'hedge', col: 0, row: 8 },
                { type: 'hedge', col: 0, row: 10 },
                { type: 'hedge', col: 0, row: 12 },
                { type: 'hedge', col: 0, row: 14 },
                { type: 'hedge', col: 18, row: 2 },
                { type: 'hedge', col: 18, row: 4 },
                { type: 'hedge', col: 18, row: 6 },
                { type: 'hedge', col: 18, row: 8 },
                { type: 'hedge', col: 18, row: 10 },
                { type: 'hedge', col: 18, row: 12 },
                { type: 'hedge', col: 18, row: 14 },
                // ---- Trees & plants ----
                { type: 'bigtree', col: 0, row: 0 },
                { type: 'bigtree', col: 18, row: 0 },
                { type: 'bigtree', col: 0, row: 16 },
                { type: 'bigtree', col: 18, row: 16 },
                { type: 'bigtree', col: 9, row: 0 },
                { type: 'bigtree', col: 9, row: 16 },
                { type: 'plant', col: 6, row: 1 },
                { type: 'plant', col: 12, row: 1 },
                { type: 'plant', col: 2, row: 7 },
                { type: 'plant', col: 16, row: 10 },
                { type: 'plant', col: 6, row: 15 },
                { type: 'plant', col: 12, row: 15 },
                // ---- Seating ----
                { type: 'loungechair', col: 5, row: 6 },
                { type: 'loungechair', col: 13, row: 6 },
                { type: 'loungechair', col: 5, row: 11 },
                { type: 'loungechair', col: 13, row: 11 },
                { type: 'beanbag', col: 16, row: 14 },
                { type: 'beanbag', col: 17, row: 15 },
            ]
        }
    ];

    let currentRoom = null;
    let placedFurniture = {};

    function getRooms() { return rooms; }
    function getRoom(id) { return rooms.find(r => r.id === id); }

    function addCustomRoom(roomDef) {
        rooms.push(roomDef);
    }

    function loadRoom(id) {
        const room = getRoom(id);
        if (!room) return null;
        currentRoom = room;
        if (!placedFurniture[id]) {
            placedFurniture[id] = [...(room.furniture || [])];
        }
        Engine.camera.x = 0;
        Engine.camera.y = 0;
        return room;
    }

    function getCurrentRoom() { return currentRoom; }

    function getFurniture(roomId) {
        return placedFurniture[roomId || currentRoom?.id] || [];
    }

    function addFurniture(type, col, row) {
        if (!currentRoom) return;
        const id = currentRoom.id;
        if (!placedFurniture[id]) placedFurniture[id] = [];
        placedFurniture[id].push({ type, col, row });
    }

    function removeFurniture(index) {
        if (!currentRoom) return;
        const furni = placedFurniture[currentRoom.id];
        if (furni && index >= 0 && index < furni.length) {
            furni.splice(index, 1);
        }
    }

    function moveFurniture(index, newCol, newRow) {
        if (!currentRoom) return;
        const furni = placedFurniture[currentRoom.id];
        if (furni && index >= 0 && index < furni.length) {
            furni[index].col = newCol;
            furni[index].row = newRow;
        }
    }

    function getFurnitureAt(col, row) {
        if (!currentRoom) return -1;
        const furni = placedFurniture[currentRoom.id];
        if (!furni) return -1;
        for (let i = furni.length - 1; i >= 0; i--) {
            if (furni[i].col === col && furni[i].row === row) return i;
        }
        return -1;
    }

    function isWalkable(col, row) {
        if (!currentRoom) return false;
        if (col < 0 || row < 0 || col >= currentRoom.cols || row >= currentRoom.rows) return false;
        const furni = getFurniture();
        return !furni.some(f => f.col === col && f.row === row);
    }

    function drawRoom() {
        if (!currentRoom) return;
        const room = currentRoom;

        // Draw background
        Engine.drawBackground(room.skyline);

        // Draw walls
        const isGlass = room.glassWalls || false;
        for (let c = 0; c < room.cols; c++) {
            Engine.drawWall(c, 0, 'right', room.wallColor, isGlass);
        }
        for (let r = 0; r < room.rows; r++) {
            Engine.drawWall(0, r, 'left', room.wallColor, isGlass);
        }

        // Draw floor tiles with pattern
        for (let r = 0; r < room.rows; r++) {
            for (let c = 0; c < room.cols; c++) {
                Engine.drawTile(c, r, room.floorColor, room.strokeColor, false, room.floorPattern || null);
            }
        }

        // Draw lights
        if (room.lights) {
            room.lights.forEach(l => {
                Engine.drawLight(l.col, l.row, l.radius || 80, l.color || undefined);
            });
        }
    }

    return {
        getRooms, getRoom, addCustomRoom, loadRoom, getCurrentRoom,
        getFurniture, addFurniture, removeFurniture, moveFurniture, getFurnitureAt,
        isWalkable, drawRoom
    };
})();
