// ===== AFAS Hotel - Isometric Engine =====

const Engine = (() => {
    const TILE_W = 64;
    const TILE_H = 32;

    let canvas, ctx;
    let camera = { x: 0, y: 0 };
    let canvasWidth = 0;
    let canvasHeight = 0;
    let frameCount = 0;

    function init(canvasEl) {
        canvas = canvasEl;
        ctx = canvas.getContext('2d');
        resize();
        window.addEventListener('resize', resize);
    }

    function resize() {
        const parent = canvas.parentElement;
        canvasWidth = parent.clientWidth;
        canvasHeight = parent.clientHeight - 48 - 52;
        canvas.width = canvasWidth;
        canvas.height = canvasHeight;
    }

    function toScreen(col, row) {
        const sx = (col - row) * (TILE_W / 2) + camera.x + canvasWidth / 2;
        const sy = (col + row) * (TILE_H / 2) + camera.y + 100;
        return { x: sx, y: sy };
    }

    function toGrid(sx, sy) {
        const mx = sx - camera.x - canvasWidth / 2;
        const my = sy - camera.y - 100;
        const col = Math.floor((mx / (TILE_W / 2) + my / (TILE_H / 2)) / 2);
        const row = Math.floor((my / (TILE_H / 2) - mx / (TILE_W / 2)) / 2);
        return { col, row };
    }

    function clear() {
        ctx.clearRect(0, 0, canvasWidth, canvasHeight);
        frameCount++;
    }

    // Background with skyline
    function drawBackground(hasSkyline) {
        const grad = ctx.createLinearGradient(0, 0, 0, canvasHeight);
        grad.addColorStop(0, '#0d1b2a');
        grad.addColorStop(0.4, '#1b2d4a');
        grad.addColorStop(1, '#0a1520');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvasWidth, canvasHeight);

        if (hasSkyline) {
            drawSkyline();
        }
    }

    function drawSkyline() {
        const baseY = canvasHeight * 0.35;
        ctx.globalAlpha = 0.12;

        const buildings = [
            { x: 0.05, w: 40, h: 80 }, { x: 0.12, w: 30, h: 120 },
            { x: 0.2, w: 50, h: 90 }, { x: 0.3, w: 25, h: 140 },
            { x: 0.38, w: 45, h: 70 }, { x: 0.48, w: 35, h: 110 },
            { x: 0.55, w: 28, h: 95 }, { x: 0.65, w: 55, h: 130 },
            { x: 0.73, w: 30, h: 85 }, { x: 0.82, w: 40, h: 105 },
            { x: 0.9, w: 35, h: 75 },
        ];

        buildings.forEach(b => {
            const bx = canvasWidth * b.x;
            ctx.fillStyle = '#1a3050';
            ctx.fillRect(bx, baseY - b.h, b.w, b.h + 200);
            ctx.fillStyle = '#ffd700';
            for (let wy = baseY - b.h + 8; wy < baseY; wy += 14) {
                for (let wx = bx + 6; wx < bx + b.w - 6; wx += 10) {
                    if (Math.random() > 0.4) {
                        ctx.fillRect(wx, wy, 4, 6);
                    }
                }
            }
        });

        // AFAS tower
        const ax = canvasWidth * 0.42;
        ctx.fillStyle = '#1a3a30';
        ctx.fillRect(ax, baseY - 160, 50, 200);
        ctx.fillStyle = '#00A651';
        ctx.globalAlpha = 0.2;
        ctx.font = 'bold 16px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('A', ax + 25, baseY - 135);
        ctx.globalAlpha = 1;
    }

    // Floor pattern types
    const FLOOR_PATTERNS = {
        wood: (x, y) => {
            ctx.strokeStyle = 'rgba(0,0,0,0.08)';
            ctx.lineWidth = 0.5;
            for (let i = 1; i < 4; i++) {
                const offset = (TILE_H / 4) * i;
                ctx.beginPath();
                ctx.moveTo(x - TILE_W / 2 + offset * 1.5, y + TILE_H / 2 - offset * 0.2);
                ctx.lineTo(x + TILE_W / 2 - offset * 0.5, y + TILE_H / 2 - offset * 0.8);
                ctx.stroke();
            }
        },
        tiles: (x, y) => {
            ctx.strokeStyle = 'rgba(0,0,0,0.06)';
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(x, y + TILE_H * 0.25);
            ctx.lineTo(x, y + TILE_H * 0.75);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(x - TILE_W / 4, y + TILE_H / 2);
            ctx.lineTo(x + TILE_W / 4, y + TILE_H / 2);
            ctx.stroke();
        },
        carpet: (x, y) => {
            ctx.fillStyle = 'rgba(255,255,255,0.03)';
            for (let i = 0; i < 5; i++) {
                const dx = (Math.sin(x * 0.1 + i) * 8);
                const dy = (Math.cos(y * 0.1 + i) * 4);
                ctx.fillRect(x + dx - 1, y + TILE_H / 2 + dy - 1, 2, 2);
            }
        },
        concrete: (x, y) => {
            ctx.fillStyle = 'rgba(0,0,0,0.03)';
            ctx.fillRect(x - 4, y + TILE_H / 2 - 2, 8, 3);
        },
        grass: (x, y) => {
            ctx.strokeStyle = 'rgba(100,200,100,0.2)';
            ctx.lineWidth = 1;
            for (let i = 0; i < 3; i++) {
                const gx = x - 6 + i * 6;
                const gy = y + TILE_H / 2;
                ctx.beginPath();
                ctx.moveTo(gx, gy);
                ctx.lineTo(gx + Math.sin(frameCount * 0.02 + i) * 2, gy - 4);
                ctx.stroke();
            }
        }
    };

    function drawTile(col, row, color = '#d4c5a9', strokeColor = '#c4b599', highlight = false, pattern = null) {
        const { x, y } = toScreen(col, row);
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + TILE_W / 2, y + TILE_H / 2);
        ctx.lineTo(x, y + TILE_H);
        ctx.lineTo(x - TILE_W / 2, y + TILE_H / 2);
        ctx.closePath();

        ctx.fillStyle = highlight ? 'rgba(0,166,81,0.25)' : color;
        ctx.fill();
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = 0.5;
        ctx.stroke();

        if (pattern && FLOOR_PATTERNS[pattern]) {
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x + TILE_W / 2, y + TILE_H / 2);
            ctx.lineTo(x, y + TILE_H);
            ctx.lineTo(x - TILE_W / 2, y + TILE_H / 2);
            ctx.closePath();
            ctx.clip();
            FLOOR_PATTERNS[pattern](x, y);
            ctx.restore();
        }
    }

    function drawWall(col, row, side, wallColor = '#e8e0d0', isGlass = false) {
        const { x, y } = toScreen(col, row);
        const wallH = 70;

        ctx.beginPath();
        if (side === 'left') {
            ctx.moveTo(x - TILE_W / 2, y + TILE_H / 2);
            ctx.lineTo(x - TILE_W / 2, y + TILE_H / 2 - wallH);
            ctx.lineTo(x, y - wallH);
            ctx.lineTo(x, y);
            ctx.closePath();
            ctx.fillStyle = isGlass ? 'rgba(180,220,240,0.25)' : wallColor;
        } else {
            ctx.moveTo(x, y);
            ctx.lineTo(x, y - wallH);
            ctx.lineTo(x + TILE_W / 2, y + TILE_H / 2 - wallH);
            ctx.lineTo(x + TILE_W / 2, y + TILE_H / 2);
            ctx.closePath();
            ctx.fillStyle = isGlass ? 'rgba(160,210,240,0.2)' : lightenColor(wallColor, 12);
        }
        ctx.fill();

        if (isGlass) {
            ctx.strokeStyle = 'rgba(255,255,255,0.15)';
            ctx.lineWidth = 1;
            ctx.stroke();
            // Reflection line
            ctx.strokeStyle = 'rgba(255,255,255,0.08)';
            ctx.lineWidth = 0.5;
            if (side === 'left') {
                const mx = (x - TILE_W / 2 + x) / 2;
                ctx.beginPath();
                ctx.moveTo(mx - 2, y - wallH + wallH / 3);
                ctx.lineTo(mx + 4, y + TILE_H / 4 - wallH / 3);
                ctx.stroke();
            } else {
                const mx = (x + x + TILE_W / 2) / 2;
                ctx.beginPath();
                ctx.moveTo(mx - 2, y - wallH + wallH / 3);
                ctx.lineTo(mx + 4, y - wallH + wallH / 3 + wallH / 2);
                ctx.stroke();
            }
        } else {
            ctx.strokeStyle = 'rgba(0,0,0,0.06)';
            ctx.lineWidth = 0.5;
            ctx.stroke();
        }
    }

    function drawLight(col, row, radius, color = 'rgba(255,240,200,0.06)') {
        const { x, y } = toScreen(col, row);
        const grad = ctx.createRadialGradient(x, y + TILE_H / 2, 0, x, y + TILE_H / 2, radius);
        grad.addColorStop(0, color);
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.fillRect(x - radius, y + TILE_H / 2 - radius, radius * 2, radius * 2);
    }

    function lightenColor(hex, percent) {
        if (hex.startsWith('rgb')) return hex;
        const num = parseInt(hex.replace('#', ''), 16);
        const r = Math.min(255, (num >> 16) + percent);
        const g = Math.min(255, ((num >> 8) & 0xff) + percent);
        const b = Math.min(255, (num & 0xff) + percent);
        return `rgb(${r},${g},${b})`;
    }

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
    function getFrame() { return frameCount; }

    return {
        TILE_W, TILE_H,
        init, resize, clear,
        toScreen, toGrid,
        drawBackground, drawTile, drawWall, drawLight, drawText,
        getCtx, getCanvas, getSize, getFrame,
        get camera() { return camera; }
    };
})();
