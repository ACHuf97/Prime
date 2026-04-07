// ===== AFAS Hotel - Furniture System =====

const Furniture = (() => {
    // Furniture catalog
    const catalog = [
        { id: 'desk', name: 'Bureau', icon: '🖥️', color: '#5a3e28', w: 1, h: 1 },
        { id: 'chair', name: 'Stoel', icon: '🪑', color: '#00A651', w: 1, h: 1 },
        { id: 'plant', name: 'Plant', icon: '🌿', color: '#27ae60', w: 1, h: 1 },
        { id: 'couch', name: 'Bank', icon: '🛋️', color: '#3498db', w: 1, h: 1 },
        { id: 'table', name: 'Tafel', icon: '📋', color: '#8e6f47', w: 1, h: 1 },
        { id: 'lamp', name: 'Lamp', icon: '💡', color: '#f1c40f', w: 1, h: 1 },
        { id: 'coffee', name: 'Koffie', icon: '☕', color: '#6d4c2e', w: 1, h: 1 },
        { id: 'printer', name: 'Printer', icon: '🖨️', color: '#95a5a6', w: 1, h: 1 },
        { id: 'whiteboard', name: 'Whiteboard', icon: '📊', color: '#ecf0f1', w: 1, h: 1 },
    ];

    function getCatalog() {
        return catalog;
    }

    function draw(ctx, item, screenX, screenY) {
        const def = catalog.find(c => c.id === item.type);
        if (!def) return;

        const baseY = screenY + Engine.TILE_H / 2;

        switch (item.type) {
            case 'desk':
                drawDesk(ctx, screenX, baseY);
                break;
            case 'chair':
                drawChair(ctx, screenX, baseY);
                break;
            case 'plant':
                drawPlant(ctx, screenX, baseY);
                break;
            case 'couch':
                drawCouch(ctx, screenX, baseY);
                break;
            case 'table':
                drawTable(ctx, screenX, baseY);
                break;
            case 'lamp':
                drawLamp(ctx, screenX, baseY);
                break;
            case 'coffee':
                drawCoffee(ctx, screenX, baseY);
                break;
            case 'printer':
                drawPrinter(ctx, screenX, baseY);
                break;
            case 'whiteboard':
                drawWhiteboard(ctx, screenX, baseY);
                break;
        }
    }

    function drawDesk(ctx, x, y) {
        // Desk surface (top)
        ctx.fillStyle = '#7a5a3e';
        ctx.beginPath();
        ctx.moveTo(x, y - 20);
        ctx.lineTo(x + 22, y - 9);
        ctx.lineTo(x, y + 2);
        ctx.lineTo(x - 22, y - 9);
        ctx.closePath();
        ctx.fill();
        // Front face
        ctx.fillStyle = '#5a3e28';
        ctx.fillRect(x - 22, y - 9, 44, 8);
        // Monitor
        ctx.fillStyle = '#2c3e50';
        ctx.fillRect(x - 8, y - 35, 16, 12);
        ctx.fillStyle = '#3498db';
        ctx.fillRect(x - 6, y - 33, 12, 8);
        // Monitor stand
        ctx.fillStyle = '#555';
        ctx.fillRect(x - 2, y - 23, 4, 4);
    }

    function drawChair(ctx, x, y) {
        // Seat
        ctx.fillStyle = '#00A651';
        ctx.beginPath();
        ctx.moveTo(x, y - 12);
        ctx.lineTo(x + 12, y - 6);
        ctx.lineTo(x, y);
        ctx.lineTo(x - 12, y - 6);
        ctx.closePath();
        ctx.fill();
        // Backrest
        ctx.fillStyle = '#008f45';
        ctx.fillRect(x - 10, y - 28, 6, 18);
        // Leg
        ctx.fillStyle = '#333';
        ctx.fillRect(x - 1, y, 2, 4);
    }

    function drawPlant(ctx, x, y) {
        // Pot
        ctx.fillStyle = '#a0522d';
        ctx.beginPath();
        ctx.moveTo(x - 8, y - 8);
        ctx.lineTo(x + 8, y - 8);
        ctx.lineTo(x + 6, y + 2);
        ctx.lineTo(x - 6, y + 2);
        ctx.closePath();
        ctx.fill();
        // Leaves
        ctx.fillStyle = '#27ae60';
        ctx.beginPath();
        ctx.arc(x, y - 18, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#2ecc71';
        ctx.beginPath();
        ctx.arc(x - 4, y - 22, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x + 5, y - 20, 6, 0, Math.PI * 2);
        ctx.fill();
    }

    function drawCouch(ctx, x, y) {
        // Base
        ctx.fillStyle = '#2980b9';
        ctx.beginPath();
        ctx.roundRect(x - 18, y - 14, 36, 14, 3);
        ctx.fill();
        // Backrest
        ctx.fillStyle = '#3498db';
        ctx.beginPath();
        ctx.roundRect(x - 18, y - 24, 36, 12, 3);
        ctx.fill();
        // Cushions
        ctx.fillStyle = '#5dade2';
        ctx.beginPath();
        ctx.arc(x - 6, y - 10, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x + 6, y - 10, 4, 0, Math.PI * 2);
        ctx.fill();
    }

    function drawTable(ctx, x, y) {
        // Table top
        ctx.fillStyle = '#a0784a';
        ctx.beginPath();
        ctx.moveTo(x, y - 14);
        ctx.lineTo(x + 18, y - 5);
        ctx.lineTo(x, y + 4);
        ctx.lineTo(x - 18, y - 5);
        ctx.closePath();
        ctx.fill();
        // Legs
        ctx.fillStyle = '#7a5a38';
        ctx.fillRect(x - 16, y - 5, 3, 8);
        ctx.fillRect(x + 13, y - 5, 3, 8);
    }

    function drawLamp(ctx, x, y) {
        // Pole
        ctx.fillStyle = '#bdc3c7';
        ctx.fillRect(x - 1, y - 30, 2, 30);
        // Base
        ctx.fillStyle = '#95a5a6';
        ctx.beginPath();
        ctx.ellipse(x, y + 2, 8, 4, 0, 0, Math.PI * 2);
        ctx.fill();
        // Shade
        ctx.fillStyle = '#f1c40f';
        ctx.beginPath();
        ctx.moveTo(x - 10, y - 30);
        ctx.lineTo(x + 10, y - 30);
        ctx.lineTo(x + 6, y - 40);
        ctx.lineTo(x - 6, y - 40);
        ctx.closePath();
        ctx.fill();
        // Glow
        ctx.fillStyle = 'rgba(241,196,15,0.15)';
        ctx.beginPath();
        ctx.arc(x, y - 25, 18, 0, Math.PI * 2);
        ctx.fill();
    }

    function drawCoffee(ctx, x, y) {
        // Saucer
        ctx.fillStyle = '#ecf0f1';
        ctx.beginPath();
        ctx.ellipse(x, y - 2, 10, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        // Cup
        ctx.fillStyle = '#fff';
        ctx.fillRect(x - 6, y - 12, 12, 10);
        ctx.beginPath();
        ctx.roundRect(x - 6, y - 12, 12, 10, 2);
        ctx.fill();
        // Coffee inside
        ctx.fillStyle = '#6d4c2e';
        ctx.fillRect(x - 4, y - 11, 8, 4);
        // Steam
        ctx.strokeStyle = 'rgba(255,255,255,0.4)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x - 2, y - 14);
        ctx.quadraticCurveTo(x - 4, y - 20, x - 1, y - 22);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x + 2, y - 15);
        ctx.quadraticCurveTo(x + 4, y - 21, x + 1, y - 24);
        ctx.stroke();
    }

    function drawPrinter(ctx, x, y) {
        // Body
        ctx.fillStyle = '#7f8c8d';
        ctx.beginPath();
        ctx.roundRect(x - 14, y - 16, 28, 16, 3);
        ctx.fill();
        // Top
        ctx.fillStyle = '#95a5a6';
        ctx.fillRect(x - 12, y - 20, 24, 6);
        // Paper slot
        ctx.fillStyle = '#ecf0f1';
        ctx.fillRect(x - 8, y - 22, 16, 4);
        // Buttons
        ctx.fillStyle = '#00A651';
        ctx.beginPath();
        ctx.arc(x + 8, y - 10, 2, 0, Math.PI * 2);
        ctx.fill();
    }

    function drawWhiteboard(ctx, x, y) {
        // Board
        ctx.fillStyle = '#ecf0f1';
        ctx.fillRect(x - 16, y - 38, 32, 24);
        // Border
        ctx.strokeStyle = '#bdc3c7';
        ctx.lineWidth = 2;
        ctx.strokeRect(x - 16, y - 38, 32, 24);
        // Some "writing"
        ctx.strokeStyle = '#e74c3c';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x - 10, y - 32);
        ctx.lineTo(x + 8, y - 28);
        ctx.stroke();
        ctx.strokeStyle = '#3498db';
        ctx.beginPath();
        ctx.moveTo(x - 8, y - 24);
        ctx.lineTo(x + 10, y - 22);
        ctx.stroke();
        // Stand
        ctx.fillStyle = '#7f8c8d';
        ctx.fillRect(x - 1, y - 14, 2, 16);
        ctx.fillRect(x - 10, y, 20, 3);
    }

    return { getCatalog, draw };
})();
