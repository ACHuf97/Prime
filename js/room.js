// ===== AFAS Hotel - Room System =====

const Room = (() => {
    const rooms = [
        {
            id: 'lobby',
            name: 'Lobby',
            desc: 'De hoofdingang van AFAS Hotel',
            cols: 12,
            rows: 12,
            floorColor: '#1a3a4a',
            strokeColor: '#2a5a6a',
            wallColor: '#0d2a3a',
            furniture: [
                { type: 'couch', col: 2, row: 2 },
                { type: 'couch', col: 3, row: 2 },
                { type: 'table', col: 2, row: 3 },
                { type: 'plant', col: 0, row: 0 },
                { type: 'plant', col: 0, row: 5 },
                { type: 'lamp', col: 9, row: 1 },
                { type: 'coffee', col: 2, row: 4 },
            ]
        },
        {
            id: 'kantoor',
            name: 'Open Kantoor',
            desc: 'De werkplek voor alle AFAS medewerkers',
            cols: 14,
            rows: 10,
            floorColor: '#1a2a3a',
            strokeColor: '#2a4a5a',
            wallColor: '#0d1a2a',
            furniture: [
                { type: 'desk', col: 2, row: 2 },
                { type: 'chair', col: 2, row: 3 },
                { type: 'desk', col: 4, row: 2 },
                { type: 'chair', col: 4, row: 3 },
                { type: 'desk', col: 6, row: 2 },
                { type: 'chair', col: 6, row: 3 },
                { type: 'desk', col: 2, row: 5 },
                { type: 'chair', col: 2, row: 6 },
                { type: 'desk', col: 4, row: 5 },
                { type: 'chair', col: 4, row: 6 },
                { type: 'printer', col: 10, row: 1 },
                { type: 'plant', col: 0, row: 0 },
                { type: 'plant', col: 8, row: 0 },
            ]
        },
        {
            id: 'vergaderzaal',
            name: 'Vergaderzaal',
            desc: 'Voor belangrijke meetings en presentaties',
            cols: 10,
            rows: 10,
            floorColor: '#2a1a3a',
            strokeColor: '#4a2a5a',
            wallColor: '#1a0d2a',
            furniture: [
                { type: 'table', col: 3, row: 3 },
                { type: 'table', col: 4, row: 3 },
                { type: 'table', col: 5, row: 3 },
                { type: 'table', col: 3, row: 4 },
                { type: 'table', col: 4, row: 4 },
                { type: 'table', col: 5, row: 4 },
                { type: 'chair', col: 2, row: 3 },
                { type: 'chair', col: 2, row: 4 },
                { type: 'chair', col: 6, row: 3 },
                { type: 'chair', col: 6, row: 4 },
                { type: 'chair', col: 3, row: 2 },
                { type: 'chair', col: 5, row: 2 },
                { type: 'chair', col: 3, row: 5 },
                { type: 'chair', col: 5, row: 5 },
                { type: 'whiteboard', col: 1, row: 0 },
            ]
        },
        {
            id: 'kantine',
            name: 'Kantine',
            desc: 'Lunchpauze! Pak een koffie en ontspan',
            cols: 12,
            rows: 10,
            floorColor: '#2a3a1a',
            strokeColor: '#4a5a2a',
            wallColor: '#1a2a0d',
            furniture: [
                { type: 'table', col: 2, row: 2 },
                { type: 'chair', col: 1, row: 2 },
                { type: 'chair', col: 3, row: 2 },
                { type: 'table', col: 6, row: 2 },
                { type: 'chair', col: 5, row: 2 },
                { type: 'chair', col: 7, row: 2 },
                { type: 'coffee', col: 2, row: 3 },
                { type: 'coffee', col: 6, row: 3 },
                { type: 'table', col: 4, row: 5 },
                { type: 'chair', col: 3, row: 5 },
                { type: 'chair', col: 5, row: 5 },
                { type: 'coffee', col: 4, row: 6 },
                { type: 'plant', col: 0, row: 0 },
                { type: 'plant', col: 9, row: 0 },
                { type: 'couch', col: 8, row: 7 },
                { type: 'couch', col: 9, row: 7 },
                { type: 'lamp', col: 10, row: 7 },
            ]
        },
        {
            id: 'dakterras',
            name: 'Dakterras',
            desc: 'Geniet van het uitzicht op het AFAS dak',
            cols: 10,
            rows: 10,
            floorColor: '#3a2a1a',
            strokeColor: '#5a4a3a',
            wallColor: '#2a1a0d',
            furniture: [
                { type: 'couch', col: 2, row: 2 },
                { type: 'couch', col: 3, row: 2 },
                { type: 'table', col: 2, row: 3 },
                { type: 'plant', col: 0, row: 0 },
                { type: 'plant', col: 7, row: 0 },
                { type: 'plant', col: 0, row: 7 },
                { type: 'plant', col: 7, row: 7 },
                { type: 'lamp', col: 5, row: 5 },
                { type: 'coffee', col: 3, row: 3 },
            ]
        }
    ];

    let currentRoom = null;
    let placedFurniture = {}; // roomId -> [{type, col, row}]

    function getRooms() {
        return rooms;
    }

    function getRoom(id) {
        return rooms.find(r => r.id === id);
    }

    function loadRoom(id) {
        const room = getRoom(id);
        if (!room) return null;
        currentRoom = room;

        // Initialize placed furniture for this room if not yet done
        if (!placedFurniture[id]) {
            placedFurniture[id] = [...room.furniture];
        }

        // Center camera
        Engine.camera.x = 0;
        Engine.camera.y = 0;

        return room;
    }

    function getCurrentRoom() {
        return currentRoom;
    }

    function getFurniture(roomId) {
        return placedFurniture[roomId || currentRoom?.id] || [];
    }

    function addFurniture(type, col, row) {
        if (!currentRoom) return;
        const id = currentRoom.id;
        if (!placedFurniture[id]) placedFurniture[id] = [];
        placedFurniture[id].push({ type, col, row });
    }

    function isWalkable(col, row) {
        if (!currentRoom) return false;
        if (col < 0 || row < 0 || col >= currentRoom.cols || row >= currentRoom.rows) return false;
        // Check furniture blocking
        const furni = getFurniture();
        return !furni.some(f => f.col === col && f.row === row);
    }

    function drawRoom() {
        if (!currentRoom) return;
        const room = currentRoom;

        // Draw walls first (back walls)
        for (let c = 0; c < room.cols; c++) {
            Engine.drawWall(c, 0, 'right', room.wallColor);
        }
        for (let r = 0; r < room.rows; r++) {
            Engine.drawWall(0, r, 'left', room.wallColor);
        }

        // Draw floor tiles
        for (let r = 0; r < room.rows; r++) {
            for (let c = 0; c < room.cols; c++) {
                Engine.drawTile(c, r, room.floorColor, room.strokeColor);
            }
        }
    }

    return {
        getRooms, getRoom, loadRoom, getCurrentRoom,
        getFurniture, addFurniture, isWalkable, drawRoom
    };
})();
