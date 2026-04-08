// ===== AFAS Hotel - Furniture System (AFAS Clubhuis Edition) =====

const Furniture = (() => {
    const catalog = [
        // Standard office
        { id: 'desk', name: 'Bureau', icon: '🖥️', cat: 'kantoor', price: 75 },
        { id: 'standdesk', name: 'Sta-bureau', icon: '🖥️', cat: 'kantoor', price: 100 },
        { id: 'chair', name: 'Bureaustoel', icon: '🪑', cat: 'kantoor', price: 40 },
        { id: 'printer', name: 'Printer', icon: '🖨️', cat: 'kantoor', price: 60 },
        { id: 'whiteboard', name: 'Whiteboard', icon: '📊', cat: 'kantoor', price: 85 },
        { id: 'beamer', name: 'Beamer', icon: '📽️', cat: 'kantoor', price: 120 },
        // Lounge
        { id: 'couch', name: 'Bank', icon: '🛋️', cat: 'lounge', price: 90 },
        { id: 'beanbag', name: 'Zitzak', icon: '🫘', cat: 'lounge', price: 50 },
        { id: 'loungechair', name: 'Lounge stoel', icon: '💺', cat: 'lounge', price: 65 },
        { id: 'table', name: 'Salontafel', icon: '📋', cat: 'lounge', price: 45 },
        // Food & drink
        { id: 'coffee', name: 'Koffieautomaat', icon: '☕', cat: 'eten', price: 110 },
        { id: 'snackbar', name: 'Snackbar', icon: '🍿', cat: 'eten', price: 130 },
        { id: 'dining', name: 'Eettafel', icon: '🍽️', cat: 'eten', price: 70 },
        { id: 'barstool', name: 'Barkruk', icon: '🪑', cat: 'eten', price: 35 },
        // Decoratie
        { id: 'plant', name: 'Plant', icon: '🌿', cat: 'deco', price: 25 },
        { id: 'bigtree', name: 'Boom', icon: '🌳', cat: 'deco', price: 55 },
        { id: 'lamp', name: 'Staande lamp', icon: '💡', cat: 'deco', price: 40 },
        { id: 'afaslogo', name: 'AFAS Logo', icon: '🏢', cat: 'deco', price: 200 },
        // Sport & fun
        { id: 'foosball', name: 'Voetbaltafel', icon: '⚽', cat: 'sport', price: 150 },
        { id: 'treadmill', name: 'Loopband', icon: '🏃', cat: 'sport', price: 180 },
        { id: 'gameconsole', name: 'Game setup', icon: '🎮', cat: 'sport', price: 200 },
        // Theater
        { id: 'theaterseat', name: 'Theaterstoel', icon: '💺', cat: 'theater', price: 55 },
        { id: 'bigscreen', name: 'Groot scherm', icon: '📺', cat: 'theater', price: 175 },
        { id: 'imaxscreen', name: 'IMAX Scherm', icon: '🎬', cat: 'theater', price: 250 },
        { id: 'spotlight', name: 'Spotlight', icon: '🔦', cat: 'theater', price: 45 },
        // Muziek
        { id: 'grandpiano', name: 'Vleugelpiano', icon: '🎹', cat: 'muziek', price: 250 },
        // Tuin & kunst
        { id: 'fountain', name: 'Fontein', icon: '⛲', cat: 'tuin', price: 200 },
        { id: 'sculpture', name: 'Sculptuur', icon: '🗿', cat: 'tuin', price: 175 },
        { id: 'lightart', name: 'Lichtinstallatie', icon: '✨', cat: 'tuin', price: 150 },
        { id: 'hedge', name: 'Haag', icon: '🌳', cat: 'tuin', price: 30 },
        { id: 'pond', name: 'Vijver', icon: '💧', cat: 'tuin', price: 120 },
        { id: 'gardenpath', name: 'Tuinpad', icon: '🪨', cat: 'tuin', price: 25 },
        { id: 'afasart', name: 'AFAS Kunstwerk', icon: '🎨', cat: 'tuin', price: 225 },
    ];

    function getCatalog() { return catalog; }

    function draw(ctx, item, screenX, screenY) {
        const baseY = screenY + Engine.TILE_H / 2;
        const fn = drawFunctions[item.type];
        if (fn) fn(ctx, screenX, baseY);
    }

    const drawFunctions = {
        desk(ctx, x, y) {
            // Modern white desk with monitor
            ctx.fillStyle = '#e8e0d0';
            ctx.beginPath();
            ctx.moveTo(x, y - 18);
            ctx.lineTo(x + 22, y - 7);
            ctx.lineTo(x, y + 4);
            ctx.lineTo(x - 22, y - 7);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = '#d4cbb8';
            ctx.fillRect(x - 22, y - 7, 44, 6);
            // Legs
            ctx.fillStyle = '#888';
            ctx.fillRect(x - 20, y - 1, 2, 5);
            ctx.fillRect(x + 18, y - 1, 2, 5);
            // Monitor
            ctx.fillStyle = '#333';
            ctx.fillRect(x - 8, y - 34, 16, 12);
            ctx.fillStyle = '#4aa3df';
            ctx.fillRect(x - 6, y - 32, 12, 8);
            ctx.fillStyle = '#aaa';
            ctx.fillRect(x - 1, y - 22, 2, 4);
        },

        standdesk(ctx, x, y) {
            // Tall standing desk
            ctx.fillStyle = '#e8e0d0';
            ctx.beginPath();
            ctx.moveTo(x, y - 28);
            ctx.lineTo(x + 20, y - 18);
            ctx.lineTo(x, y - 8);
            ctx.lineTo(x - 20, y - 18);
            ctx.closePath();
            ctx.fill();
            // Tall legs
            ctx.fillStyle = '#666';
            ctx.fillRect(x - 18, y - 18, 2, 20);
            ctx.fillRect(x + 16, y - 18, 2, 20);
            // Height indicator
            ctx.fillStyle = '#00A651';
            ctx.fillRect(x - 19, y - 12, 3, 2);
            // Monitor higher up
            ctx.fillStyle = '#333';
            ctx.fillRect(x - 7, y - 44, 14, 12);
            ctx.fillStyle = '#4aa3df';
            ctx.fillRect(x - 5, y - 42, 10, 8);
            ctx.fillStyle = '#aaa';
            ctx.fillRect(x - 1, y - 32, 2, 4);
        },

        chair(ctx, x, y) {
            // Modern ergonomic chair
            ctx.fillStyle = '#444';
            ctx.beginPath();
            ctx.moveTo(x, y - 10);
            ctx.lineTo(x + 10, y - 5);
            ctx.lineTo(x, y);
            ctx.lineTo(x - 10, y - 5);
            ctx.closePath();
            ctx.fill();
            // Backrest
            ctx.fillStyle = '#555';
            ctx.beginPath();
            ctx.roundRect(x - 8, y - 26, 5, 18, 2);
            ctx.fill();
            // Chrome base
            ctx.fillStyle = '#999';
            ctx.fillRect(x - 1, y, 2, 4);
            ctx.fillRect(x - 6, y + 3, 12, 1);
        },

        printer(ctx, x, y) {
            ctx.fillStyle = '#e0e0e0';
            ctx.beginPath();
            ctx.roundRect(x - 14, y - 16, 28, 16, 3);
            ctx.fill();
            ctx.fillStyle = '#ccc';
            ctx.fillRect(x - 12, y - 20, 24, 6);
            ctx.fillStyle = '#f5f5f5';
            ctx.fillRect(x - 8, y - 22, 16, 4);
            ctx.fillStyle = '#00A651';
            ctx.beginPath();
            ctx.arc(x + 8, y - 10, 2, 0, Math.PI * 2);
            ctx.fill();
        },

        whiteboard(ctx, x, y) {
            ctx.fillStyle = '#fff';
            ctx.fillRect(x - 16, y - 40, 32, 26);
            ctx.strokeStyle = '#ddd';
            ctx.lineWidth = 2;
            ctx.strokeRect(x - 16, y - 40, 32, 26);
            ctx.strokeStyle = '#e74c3c';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(x - 10, y - 34);
            ctx.lineTo(x + 8, y - 30);
            ctx.stroke();
            ctx.strokeStyle = '#3498db';
            ctx.beginPath();
            ctx.moveTo(x - 8, y - 26);
            ctx.lineTo(x + 10, y - 22);
            ctx.stroke();
            ctx.fillStyle = '#aaa';
            ctx.fillRect(x - 1, y - 14, 2, 16);
            ctx.fillRect(x - 10, y, 20, 3);
        },

        beamer(ctx, x, y) {
            // Ceiling-mounted projector
            ctx.fillStyle = '#ddd';
            ctx.fillRect(x - 2, y - 50, 4, 10);
            ctx.fillStyle = '#ccc';
            ctx.beginPath();
            ctx.roundRect(x - 10, y - 42, 20, 10, 3);
            ctx.fill();
            ctx.fillStyle = '#333';
            ctx.beginPath();
            ctx.arc(x - 4, y - 37, 3, 0, Math.PI * 2);
            ctx.fill();
            // Light cone
            ctx.fillStyle = 'rgba(255,255,200,0.08)';
            ctx.beginPath();
            ctx.moveTo(x - 6, y - 32);
            ctx.lineTo(x - 20, y + 4);
            ctx.lineTo(x + 20, y + 4);
            ctx.lineTo(x + 6, y - 32);
            ctx.closePath();
            ctx.fill();
        },

        couch(ctx, x, y) {
            // Modern couch
            ctx.fillStyle = '#5a7a8a';
            ctx.beginPath();
            ctx.roundRect(x - 18, y - 14, 36, 14, 4);
            ctx.fill();
            ctx.fillStyle = '#6a8a9a';
            ctx.beginPath();
            ctx.roundRect(x - 18, y - 24, 36, 12, 4);
            ctx.fill();
            // Cushions
            ctx.fillStyle = '#7a9aaa';
            ctx.beginPath();
            ctx.arc(x - 6, y - 10, 4, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(x + 6, y - 10, 4, 0, Math.PI * 2);
            ctx.fill();
        },

        beanbag(ctx, x, y) {
            // Zitzak
            ctx.fillStyle = '#00A651';
            ctx.beginPath();
            ctx.ellipse(x, y - 8, 14, 10, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#008f45';
            ctx.beginPath();
            ctx.ellipse(x - 2, y - 14, 8, 6, -0.3, 0, Math.PI * 2);
            ctx.fill();
            // Highlight
            ctx.fillStyle = 'rgba(255,255,255,0.1)';
            ctx.beginPath();
            ctx.ellipse(x + 4, y - 12, 4, 3, 0, 0, Math.PI * 2);
            ctx.fill();
        },

        loungechair(ctx, x, y) {
            // Modern lounge chair
            ctx.fillStyle = '#8a6a4a';
            ctx.beginPath();
            ctx.roundRect(x - 12, y - 12, 24, 12, 3);
            ctx.fill();
            ctx.fillStyle = '#9a7a5a';
            ctx.beginPath();
            ctx.roundRect(x - 14, y - 26, 8, 18, 3);
            ctx.fill();
            ctx.beginPath();
            ctx.roundRect(x + 6, y - 26, 8, 18, 3);
            ctx.fill();
            // Cushion
            ctx.fillStyle = '#ddd';
            ctx.beginPath();
            ctx.ellipse(x, y - 9, 8, 4, 0, 0, Math.PI * 2);
            ctx.fill();
        },

        table(ctx, x, y) {
            // Salontafel
            ctx.fillStyle = '#c0a882';
            ctx.beginPath();
            ctx.moveTo(x, y - 12);
            ctx.lineTo(x + 18, y - 3);
            ctx.lineTo(x, y + 6);
            ctx.lineTo(x - 18, y - 3);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = '#a08862';
            ctx.fillRect(x - 16, y - 3, 2, 7);
            ctx.fillRect(x + 14, y - 3, 2, 7);
        },

        coffee(ctx, x, y) {
            // Koffieautomaat (big machine)
            ctx.fillStyle = '#555';
            ctx.beginPath();
            ctx.roundRect(x - 10, y - 36, 20, 36, 3);
            ctx.fill();
            ctx.fillStyle = '#333';
            ctx.fillRect(x - 8, y - 30, 16, 10);
            // Screen
            ctx.fillStyle = '#4aa3df';
            ctx.fillRect(x - 6, y - 28, 12, 6);
            // Drip area
            ctx.fillStyle = '#444';
            ctx.fillRect(x - 6, y - 16, 12, 8);
            // Cup
            ctx.fillStyle = '#fff';
            ctx.fillRect(x - 3, y - 12, 6, 5);
            // AFAS green accent
            ctx.fillStyle = '#00A651';
            ctx.fillRect(x - 10, y - 36, 20, 3);
        },

        snackbar(ctx, x, y) {
            // Snack counter
            ctx.fillStyle = '#e0d5c0';
            ctx.beginPath();
            ctx.moveTo(x, y - 20);
            ctx.lineTo(x + 24, y - 8);
            ctx.lineTo(x, y + 4);
            ctx.lineTo(x - 24, y - 8);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = '#c8bda8';
            ctx.fillRect(x - 24, y - 8, 48, 8);
            // Snacks on top
            ctx.fillStyle = '#e74c3c';
            ctx.beginPath();
            ctx.arc(x - 6, y - 16, 3, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#f39c12';
            ctx.beginPath();
            ctx.arc(x + 4, y - 14, 3, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#27ae60';
            ctx.beginPath();
            ctx.arc(x - 2, y - 12, 2, 0, Math.PI * 2);
            ctx.fill();
        },

        dining(ctx, x, y) {
            // Round dining table
            ctx.fillStyle = '#d4c5a9';
            ctx.beginPath();
            ctx.ellipse(x, y - 12, 18, 9, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#baa888';
            ctx.fillRect(x - 2, y - 3, 4, 6);
            // Plate
            ctx.fillStyle = '#fff';
            ctx.beginPath();
            ctx.ellipse(x - 4, y - 14, 5, 2.5, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.ellipse(x + 5, y - 11, 5, 2.5, 0, 0, Math.PI * 2);
            ctx.fill();
        },

        barstool(ctx, x, y) {
            // Bar stool
            ctx.fillStyle = '#888';
            ctx.fillRect(x - 1, y - 4, 2, 8);
            ctx.fillStyle = '#666';
            ctx.fillRect(x - 6, y + 3, 12, 1);
            ctx.fillStyle = '#444';
            ctx.beginPath();
            ctx.ellipse(x, y - 6, 8, 4, 0, 0, Math.PI * 2);
            ctx.fill();
            // Footrest
            ctx.fillStyle = '#999';
            ctx.fillRect(x - 5, y, 10, 1);
        },

        plant(ctx, x, y) {
            ctx.fillStyle = '#9a7a5a';
            ctx.beginPath();
            ctx.moveTo(x - 7, y - 6);
            ctx.lineTo(x + 7, y - 6);
            ctx.lineTo(x + 5, y + 3);
            ctx.lineTo(x - 5, y + 3);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = '#3a9a5a';
            ctx.beginPath();
            ctx.arc(x, y - 16, 10, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#4aba6a';
            ctx.beginPath();
            ctx.arc(x - 4, y - 20, 7, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(x + 5, y - 18, 6, 0, Math.PI * 2);
            ctx.fill();
        },

        bigtree(ctx, x, y) {
            // Indoor tree (biophilic)
            ctx.fillStyle = '#8a6a4a';
            ctx.fillRect(x - 3, y - 20, 6, 22);
            ctx.fillStyle = '#2d8a4a';
            ctx.beginPath();
            ctx.arc(x, y - 32, 16, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#3aaa5a';
            ctx.beginPath();
            ctx.arc(x - 8, y - 38, 10, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(x + 8, y - 36, 10, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(x, y - 42, 9, 0, Math.PI * 2);
            ctx.fill();
            // Pot
            ctx.fillStyle = '#888';
            ctx.beginPath();
            ctx.moveTo(x - 10, y - 2);
            ctx.lineTo(x + 10, y - 2);
            ctx.lineTo(x + 8, y + 4);
            ctx.lineTo(x - 8, y + 4);
            ctx.closePath();
            ctx.fill();
        },

        lamp(ctx, x, y) {
            ctx.fillStyle = '#ccc';
            ctx.fillRect(x - 1, y - 30, 2, 30);
            ctx.fillStyle = '#aaa';
            ctx.beginPath();
            ctx.ellipse(x, y + 2, 7, 3, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#f5e6c8';
            ctx.beginPath();
            ctx.moveTo(x - 8, y - 30);
            ctx.lineTo(x + 8, y - 30);
            ctx.lineTo(x + 5, y - 40);
            ctx.lineTo(x - 5, y - 40);
            ctx.closePath();
            ctx.fill();
            // Glow
            ctx.fillStyle = 'rgba(255,240,200,0.1)';
            ctx.beginPath();
            ctx.arc(x, y - 25, 20, 0, Math.PI * 2);
            ctx.fill();
        },

        afaslogo(ctx, x, y) {
            // AFAS logo on a stand
            ctx.fillStyle = '#888';
            ctx.fillRect(x - 1, y - 10, 2, 12);
            ctx.fillRect(x - 8, y, 16, 2);
            // Logo block
            ctx.fillStyle = '#00A651';
            ctx.beginPath();
            ctx.roundRect(x - 14, y - 30, 28, 22, 5);
            ctx.fill();
            // A letter
            ctx.fillStyle = '#fff';
            ctx.font = 'bold 16px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('A', x, y - 14);
        },

        foosball(ctx, x, y) {
            // Foosball table
            ctx.fillStyle = '#2a6a2a';
            ctx.beginPath();
            ctx.moveTo(x, y - 16);
            ctx.lineTo(x + 22, y - 5);
            ctx.lineTo(x, y + 6);
            ctx.lineTo(x - 22, y - 5);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = '#1a4a1a';
            ctx.fillRect(x - 22, y - 5, 44, 8);
            // Rods
            ctx.strokeStyle = '#ccc';
            ctx.lineWidth = 1.5;
            for (let i = 0; i < 4; i++) {
                const ry = y - 14 + i * 4;
                ctx.beginPath();
                ctx.moveTo(x - 20, ry);
                ctx.lineTo(x + 20, ry);
                ctx.stroke();
            }
            // Legs
            ctx.fillStyle = '#555';
            ctx.fillRect(x - 20, y + 3, 3, 5);
            ctx.fillRect(x + 17, y + 3, 3, 5);
        },

        treadmill(ctx, x, y) {
            // Treadmill
            ctx.fillStyle = '#444';
            ctx.beginPath();
            ctx.roundRect(x - 14, y - 6, 28, 10, 3);
            ctx.fill();
            // Belt
            ctx.fillStyle = '#333';
            ctx.fillRect(x - 12, y - 4, 24, 6);
            // Handlebars
            ctx.fillStyle = '#888';
            ctx.fillRect(x - 12, y - 34, 2, 30);
            ctx.fillRect(x + 10, y - 34, 2, 30);
            ctx.fillRect(x - 12, y - 34, 24, 2);
            // Display
            ctx.fillStyle = '#4aa3df';
            ctx.fillRect(x - 4, y - 32, 8, 5);
        },

        gameconsole(ctx, x, y) {
            // Gaming setup with screen
            ctx.fillStyle = '#222';
            ctx.fillRect(x - 14, y - 30, 28, 20);
            ctx.fillStyle = '#1a1a2e';
            ctx.fillRect(x - 12, y - 28, 24, 16);
            // Screen content
            ctx.fillStyle = '#e74c3c';
            ctx.fillRect(x - 6, y - 24, 4, 4);
            ctx.fillStyle = '#3498db';
            ctx.fillRect(x + 2, y - 22, 4, 4);
            // Stand
            ctx.fillStyle = '#444';
            ctx.fillRect(x - 2, y - 10, 4, 4);
            // Controller
            ctx.fillStyle = '#333';
            ctx.beginPath();
            ctx.roundRect(x - 8, y - 4, 16, 6, 3);
            ctx.fill();
        },

        theaterseat(ctx, x, y) {
            // Theater/cinema seat
            ctx.fillStyle = '#8a2020';
            ctx.beginPath();
            ctx.roundRect(x - 10, y - 10, 20, 10, 3);
            ctx.fill();
            ctx.fillStyle = '#a02828';
            ctx.beginPath();
            ctx.roundRect(x - 10, y - 24, 20, 16, 3);
            ctx.fill();
            // Armrests
            ctx.fillStyle = '#666';
            ctx.fillRect(x - 12, y - 14, 3, 8);
            ctx.fillRect(x + 9, y - 14, 3, 8);
        },

        bigscreen(ctx, x, y) {
            // Large cinema/presentation screen
            ctx.fillStyle = '#222';
            ctx.fillRect(x - 24, y - 44, 48, 30);
            ctx.fillStyle = '#111';
            ctx.fillRect(x - 22, y - 42, 44, 26);
            // Content
            ctx.fillStyle = '#00A651';
            ctx.globalAlpha = 0.4;
            ctx.fillRect(x - 22, y - 42, 44, 26);
            ctx.globalAlpha = 1;
            ctx.fillStyle = '#fff';
            ctx.font = 'bold 8px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('AFAS', x, y - 26);
            // Stand
            ctx.fillStyle = '#555';
            ctx.fillRect(x - 2, y - 14, 4, 16);
            ctx.fillRect(x - 12, y, 24, 3);
        },

        spotlight(ctx, x, y) {
            // Stage spotlight
            ctx.fillStyle = '#444';
            ctx.fillRect(x - 1, y - 20, 2, 22);
            ctx.fillStyle = '#555';
            ctx.fillRect(x - 6, y, 12, 2);
            // Light head
            ctx.fillStyle = '#666';
            ctx.beginPath();
            ctx.arc(x, y - 22, 6, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ffd700';
            ctx.beginPath();
            ctx.arc(x, y - 22, 4, 0, Math.PI * 2);
            ctx.fill();
            // Light cone
            ctx.fillStyle = 'rgba(255,215,0,0.06)';
            ctx.beginPath();
            ctx.moveTo(x - 4, y - 18);
            ctx.lineTo(x - 16, y + 4);
            ctx.lineTo(x + 16, y + 4);
            ctx.lineTo(x + 4, y - 18);
            ctx.closePath();
            ctx.fill();
        },

        grandpiano(ctx, x, y) {
            // Grand piano body (top view, isometric)
            ctx.fillStyle = '#1a1a1a';
            ctx.beginPath();
            ctx.moveTo(x - 20, y - 8);
            ctx.quadraticCurveTo(x - 24, y - 20, x - 10, y - 28);
            ctx.quadraticCurveTo(x + 5, y - 34, x + 18, y - 22);
            ctx.quadraticCurveTo(x + 24, y - 14, x + 20, y - 4);
            ctx.lineTo(x - 20, y - 8);
            ctx.closePath();
            ctx.fill();
            // Piano lid highlight
            ctx.fillStyle = '#2a2a2a';
            ctx.beginPath();
            ctx.moveTo(x - 16, y - 10);
            ctx.quadraticCurveTo(x - 18, y - 18, x - 8, y - 24);
            ctx.quadraticCurveTo(x + 2, y - 28, x + 14, y - 20);
            ctx.lineTo(x + 6, y - 10);
            ctx.closePath();
            ctx.fill();
            // Lid prop (open lid)
            ctx.strokeStyle = '#333';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(x + 2, y - 16);
            ctx.lineTo(x + 4, y - 38);
            ctx.stroke();
            // Lid panel
            ctx.fillStyle = '#222';
            ctx.beginPath();
            ctx.moveTo(x + 4, y - 38);
            ctx.lineTo(x + 18, y - 30);
            ctx.lineTo(x + 14, y - 20);
            ctx.closePath();
            ctx.fill();
            // Keys (white strip)
            ctx.fillStyle = '#f5f0e8';
            ctx.fillRect(x - 18, y - 9, 30, 4);
            // Black keys
            ctx.fillStyle = '#111';
            for (let k = 0; k < 8; k++) {
                ctx.fillRect(x - 16 + k * 3.6, y - 9, 2, 2.5);
            }
            // Legs
            ctx.fillStyle = '#111';
            ctx.fillRect(x - 18, y - 4, 2, 6);
            ctx.fillRect(x + 16, y - 4, 2, 6);
            ctx.fillRect(x - 2, y - 4, 2, 6);
            // Pedals
            ctx.fillStyle = '#c8a84a';
            ctx.fillRect(x - 3, y + 1, 1.5, 2);
            ctx.fillRect(x, y + 1, 1.5, 2);
            ctx.fillRect(x + 3, y + 1, 1.5, 2);
        },

        imaxscreen(ctx, x, y) {
            // Massive IMAX-style screen spanning wide
            const sw = 80; // screen width
            const sh = 46; // screen height
            // Frame
            ctx.fillStyle = '#111';
            ctx.fillRect(x - sw/2 - 3, y - sh - 6, sw + 6, sh + 8);
            // Screen
            ctx.fillStyle = '#0a0a2a';
            ctx.fillRect(x - sw/2, y - sh - 3, sw, sh);
            // Movie content glow
            const grad = ctx.createLinearGradient(x - sw/2, y - sh, x + sw/2, y - 3);
            grad.addColorStop(0, 'rgba(0,80,160,0.4)');
            grad.addColorStop(0.5, 'rgba(0,120,200,0.3)');
            grad.addColorStop(1, 'rgba(0,60,120,0.4)');
            ctx.fillStyle = grad;
            ctx.fillRect(x - sw/2, y - sh - 3, sw, sh);
            // "Film" content
            ctx.fillStyle = 'rgba(255,255,255,0.15)';
            ctx.fillRect(x - 20, y - sh + 10, 40, 20);
            ctx.fillStyle = 'rgba(255,255,255,0.5)';
            ctx.font = 'bold 10px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('AFAS LIVE', x, y - sh + 24);
            // Screen glow on floor
            ctx.fillStyle = 'rgba(50,120,200,0.04)';
            ctx.beginPath();
            ctx.moveTo(x - sw/2, y - 3);
            ctx.lineTo(x - sw/2 - 20, y + 30);
            ctx.lineTo(x + sw/2 + 20, y + 30);
            ctx.lineTo(x + sw/2, y - 3);
            ctx.closePath();
            ctx.fill();
        },

        fountain(ctx, x, y) {
            // Base pool
            ctx.fillStyle = 'rgba(80,160,220,0.35)';
            ctx.beginPath();
            ctx.ellipse(x, y - 2, 20, 10, 0, 0, Math.PI * 2);
            ctx.fill();
            // Pool rim
            ctx.strokeStyle = '#aaa';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.ellipse(x, y - 2, 20, 10, 0, 0, Math.PI * 2);
            ctx.stroke();
            // Center pillar
            ctx.fillStyle = '#ccc';
            ctx.fillRect(x - 3, y - 24, 6, 22);
            // Top basin
            ctx.fillStyle = '#bbb';
            ctx.beginPath();
            ctx.ellipse(x, y - 24, 8, 4, 0, 0, Math.PI * 2);
            ctx.fill();
            // Water streams (animated)
            const frame = Engine.getFrame();
            ctx.strokeStyle = 'rgba(120,190,255,0.5)';
            ctx.lineWidth = 1.5;
            for (let i = 0; i < 6; i++) {
                const angle = (i / 6) * Math.PI * 2 + frame * 0.02;
                const wx = Math.cos(angle) * 10;
                const wy = Math.sin(angle) * 5;
                ctx.beginPath();
                ctx.moveTo(x, y - 24);
                ctx.quadraticCurveTo(x + wx, y - 30 + Math.sin(frame * 0.05 + i) * 2, x + wx * 1.4, y - 8 + wy);
                ctx.stroke();
            }
            // Water droplets
            ctx.fillStyle = 'rgba(150,210,255,0.4)';
            for (let i = 0; i < 4; i++) {
                const dx = Math.sin(frame * 0.03 + i * 1.5) * 14;
                const dy = Math.cos(frame * 0.04 + i * 2) * 6;
                ctx.beginPath();
                ctx.arc(x + dx, y - 6 + dy, 1.5, 0, Math.PI * 2);
                ctx.fill();
            }
        },

        sculpture(ctx, x, y) {
            // Abstract modern sculpture
            // Base/pedestal
            ctx.fillStyle = '#999';
            ctx.fillRect(x - 10, y - 6, 20, 8);
            ctx.fillStyle = '#aaa';
            ctx.beginPath();
            ctx.moveTo(x - 10, y - 6);
            ctx.lineTo(x + 10, y - 6);
            ctx.lineTo(x + 8, y - 10);
            ctx.lineTo(x - 8, y - 10);
            ctx.closePath();
            ctx.fill();
            // Abstract shape - twisted metal
            ctx.strokeStyle = '#d4a040';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(x - 4, y - 10);
            ctx.bezierCurveTo(x - 12, y - 28, x + 14, y - 32, x + 2, y - 44);
            ctx.stroke();
            ctx.strokeStyle = '#c08030';
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(x + 4, y - 10);
            ctx.bezierCurveTo(x + 12, y - 24, x - 10, y - 36, x - 2, y - 48);
            ctx.stroke();
            // Top sphere
            ctx.fillStyle = '#d4a040';
            ctx.beginPath();
            ctx.arc(x, y - 46, 5, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = 'rgba(255,255,255,0.2)';
            ctx.beginPath();
            ctx.arc(x - 1, y - 48, 2, 0, Math.PI * 2);
            ctx.fill();
        },

        lightart(ctx, x, y) {
            // Light art installation
            const frame = Engine.getFrame();
            // Base pole
            ctx.fillStyle = '#444';
            ctx.fillRect(x - 2, y - 30, 4, 32);
            ctx.fillRect(x - 8, y, 16, 3);
            // Light rings
            const colors = ['rgba(0,166,81,0.3)', 'rgba(0,120,212,0.3)', 'rgba(231,76,60,0.25)', 'rgba(243,156,18,0.25)'];
            for (let i = 0; i < 4; i++) {
                const ry = y - 14 - i * 7;
                const pulse = Math.sin(frame * 0.04 + i * 0.8) * 0.3 + 0.7;
                ctx.strokeStyle = colors[i];
                ctx.lineWidth = 2;
                ctx.globalAlpha = pulse;
                ctx.beginPath();
                ctx.ellipse(x, ry, 12 - i * 1.5, 6 - i * 0.8, 0, 0, Math.PI * 2);
                ctx.stroke();
            }
            ctx.globalAlpha = 1;
            // Glow
            ctx.fillStyle = 'rgba(100,200,150,0.04)';
            ctx.beginPath();
            ctx.arc(x, y - 20, 25, 0, Math.PI * 2);
            ctx.fill();
        },

        hedge(ctx, x, y) {
            // Trimmed hedge
            ctx.fillStyle = '#2a6a2a';
            ctx.beginPath();
            ctx.roundRect(x - 14, y - 16, 28, 16, 4);
            ctx.fill();
            ctx.fillStyle = '#3a8a3a';
            ctx.beginPath();
            ctx.roundRect(x - 12, y - 18, 24, 10, 4);
            ctx.fill();
            // Leaf texture
            ctx.fillStyle = 'rgba(60,140,60,0.5)';
            for (let i = 0; i < 6; i++) {
                ctx.beginPath();
                ctx.arc(x - 8 + i * 4, y - 12 + (i % 2) * 3, 3, 0, Math.PI * 2);
                ctx.fill();
            }
        },

        pond(ctx, x, y) {
            // Small decorative pond
            ctx.fillStyle = 'rgba(60,140,200,0.3)';
            ctx.beginPath();
            ctx.ellipse(x, y - 2, 18, 9, 0, 0, Math.PI * 2);
            ctx.fill();
            // Water rim with stones
            ctx.strokeStyle = '#888';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.ellipse(x, y - 2, 18, 9, 0, 0, Math.PI * 2);
            ctx.stroke();
            // Ripples (animated)
            const frame = Engine.getFrame();
            ctx.strokeStyle = 'rgba(150,210,255,0.2)';
            ctx.lineWidth = 0.5;
            const r1 = 4 + Math.sin(frame * 0.03) * 2;
            ctx.beginPath();
            ctx.ellipse(x - 4, y - 3, r1, r1 * 0.5, 0, 0, Math.PI * 2);
            ctx.stroke();
            const r2 = 3 + Math.cos(frame * 0.04) * 2;
            ctx.beginPath();
            ctx.ellipse(x + 5, y - 1, r2, r2 * 0.5, 0, 0, Math.PI * 2);
            ctx.stroke();
            // Lily pad
            ctx.fillStyle = 'rgba(50,160,50,0.4)';
            ctx.beginPath();
            ctx.ellipse(x + 6, y - 4, 4, 2, 0.3, 0, Math.PI * 1.8);
            ctx.fill();
        },

        gardenpath(ctx, x, y) {
            // Stepping stones
            ctx.fillStyle = '#b0a890';
            ctx.beginPath();
            ctx.ellipse(x - 6, y - 2, 6, 3, 0.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.ellipse(x + 5, y + 2, 5, 2.5, -0.3, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.ellipse(x - 2, y + 6, 5, 3, 0.1, 0, Math.PI * 2);
            ctx.fill();
            // Subtle stone texture
            ctx.strokeStyle = 'rgba(0,0,0,0.08)';
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.ellipse(x - 6, y - 2, 6, 3, 0.2, 0, Math.PI * 2);
            ctx.stroke();
        },

        afasart(ctx, x, y) {
            // AFAS branded art piece - illuminated sign/text on pedestal
            // Pedestal
            ctx.fillStyle = '#888';
            ctx.fillRect(x - 12, y - 4, 24, 6);
            ctx.fillStyle = '#999';
            ctx.beginPath();
            ctx.moveTo(x - 12, y - 4);
            ctx.lineTo(x + 12, y - 4);
            ctx.lineTo(x + 10, y - 8);
            ctx.lineTo(x - 10, y - 8);
            ctx.closePath();
            ctx.fill();
            // Art panel
            ctx.fillStyle = '#1a1a2a';
            ctx.beginPath();
            ctx.roundRect(x - 16, y - 42, 32, 34, 3);
            ctx.fill();
            // AFAS green gradient
            const frame = Engine.getFrame();
            const pulse = Math.sin(frame * 0.02) * 0.15 + 0.85;
            ctx.globalAlpha = pulse;
            ctx.fillStyle = '#00A651';
            ctx.beginPath();
            ctx.roundRect(x - 14, y - 40, 28, 30, 2);
            ctx.fill();
            // "A" letter with glow
            ctx.fillStyle = '#fff';
            ctx.font = 'bold 20px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('A', x, y - 18);
            // Subtitle
            ctx.font = '600 6px Inter, sans-serif';
            ctx.fillText('SOFTWARE', x, y - 12);
            ctx.globalAlpha = 1;
            // Glow effect
            ctx.fillStyle = 'rgba(0,166,81,0.06)';
            ctx.beginPath();
            ctx.arc(x, y - 25, 30, 0, Math.PI * 2);
            ctx.fill();
        }
    };

    return { getCatalog, draw };
})();