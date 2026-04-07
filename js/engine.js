// ===== AFAS Hotel - Isometric Engine =====

const Engine = (() => {
    // Isometric tile dimensions
    const TILE_W = 64;
    const TILE_H = 32;

    let canvas, ctx;
    let camera = { x: 0, y: 0 };
    let canvasWidth = 0;
    let canvasHeight = 0;

    function init(canvasEl) {
        canvas = canvasEl;
        ctx = canvas.getContext('2d');
        resize();
        window.addEventListener('resize', resize);
    }

    function resize() {
        const parent = canvas.parentElement;
        canvasWidth = parent.clientWidth;
        canvasHeight = parent.clientHeight - 48 - 52; // top bar + bottom bar
        canvas.width = canvasWidth;
        canvas.height = canvasHeight;
    }

    // Convert grid coords (col, row) to screen pixel coords
    function toScreen(col, row) {
        const sx = (col - row) * (TILE_W / 2) + camera.x + canvasWidth / 2;
        const sy = (col + row) * (TILE_H / 2) + camera.y + 80;
        return { x: sx, y: sy };
    }

    // Convert screen pixel coords to grid coords
    function toGrid(sx, sy) {
        const mx = sx - camera.x - canvasWidth / 2;
        const my = sy - camera.y - 80;
        const col = Math.floor((mx / (TILE_W / 2) + my / (TILE_H / 2)) / 2);
        const row = Math.floor((my / (TILE_H / 2) - mx / (TILE_W / 2)) / 2);
        return { col, row };
    }

    function clear() {
        ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    }

    // Draw an isometric tile
    function drawTile(col, row, color = '#1a3a4a', strokeColor = '#2a5a6a', highlight = false) {
        const { x, y } = toScreen(col, row);
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + TILE_W / 2, y + TILE_H / 2);
        ctx.lineTo(x, y + TILE_H);
        ctx.lineTo(x - TILE_W / 2, y + TILE_H / 2);
        ctx.closePath();

        if (highlight) {
            ctx.fillStyle = 'rgba(0,166,81,0.25)';
        } else {
            ctx.fillStyle = color;
        }
        ctx.fill();
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = 1;
        ctx.stroke();
    }

    // Draw a wall segment
    function drawWall(col, row, side, wallColor = '#0d2a3a') {
        const { x, y } = toScreen(col, row);
        const wallH = 60;
        ctx.beginPath();
        if (side === 'left') {
            ctx.moveTo(x - TILE_W / 2, y + TILE_H / 2);
            ctx.lineTo(x - TILE_W / 2, y + TILE_H / 2 - wallH);
            ctx.lineTo(x, y - wallH);
            ctx.lineTo(x, y);
            ctx.closePath();
            ctx.fillStyle = wallColor;
        } else {
            ctx.moveTo(x, y);
            ctx.lineTo(x, y - wallH);
            ctx.lineTo(x + TILE_W / 2, y + TILE_H / 2 - wallH);
            ctx.lineTo(x + TILE_W / 2, y + TILE_H / 2);
            ctx.closePath();
            ctx.fillStyle = lightenColor(wallColor, 15);
        }
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.05)';
        ctx.lineWidth = 1;
        ctx.stroke();
    }

    function lightenColor(hex, percent) {
        const num = parseInt(hex.replace('#', ''), 16);
        const r = Math.min(255, (num >> 16) + percent);
        const g = Math.min(255, ((num >> 8) & 0xff) + percent);
        const b = Math.min(255, (num & 0xff) + percent);
        return `rgb(${r},${g},${b})`;
    }

    // Draw text above a position
    function drawText(text, sx, sy, color = '#fff', size = 12) {
        ctx.font = `600 ${size}px Inter, sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillStyle = 'rgba(0,0,0,0.5)';
        ctx.fillText(text, sx + 1, sy + 1);
        ctx.fillStyle = color;
        ctx.fillText(text, sx, sy);
    }

    function getCtx() { return ctx; }
    function getCanvas() { return canvas; }
    function getSize() { return { width: canvasWidth, height: canvasHeight }; }

    return {
        TILE_W, TILE_H,
        init, resize, clear,
        toScreen, toGrid,
        drawTile, drawWall, drawText,
        getCtx, getCanvas, getSize,
        get camera() { return camera; }
    };
})();
