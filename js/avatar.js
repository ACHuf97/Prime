// ===== AFAS Hotel - Avatar System =====

const Avatar = (() => {
    function draw(ctx, screenX, screenY, color, name, direction, isDancing, isWaving, animFrame) {
        const baseY = screenY + Engine.TILE_H / 2;

        // Shadow
        ctx.beginPath();
        ctx.ellipse(screenX, baseY + 2, 14, 6, 0, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0,0,0,0.3)';
        ctx.fill();

        // Body bounce for dancing
        let bodyOffset = 0;
        if (isDancing) {
            bodyOffset = Math.sin(animFrame * 0.3) * 3;
        }

        // Legs
        const legSpread = isDancing ? Math.sin(animFrame * 0.3) * 4 : 0;
        ctx.fillStyle = '#2c3e50';
        ctx.fillRect(screenX - 5 - legSpread, baseY - 18 + bodyOffset, 5, 18);
        ctx.fillRect(screenX + legSpread, baseY - 18 + bodyOffset, 5, 18);

        // Body
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.roundRect(screenX - 10, baseY - 38 + bodyOffset, 20, 22, 3);
        ctx.fill();

        // AFAS badge on body
        ctx.fillStyle = 'rgba(255,255,255,0.3)';
        ctx.font = '600 7px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('A', screenX, baseY - 24 + bodyOffset);

        // Arms
        const armAngle = isDancing ? Math.sin(animFrame * 0.3) * 0.5 : 0;
        const waveAngle = isWaving ? Math.sin(animFrame * 0.4) * 0.4 - 0.8 : 0;

        ctx.save();
        // Left arm
        ctx.translate(screenX - 10, baseY - 34 + bodyOffset);
        ctx.rotate(isDancing ? -armAngle : 0);
        ctx.fillStyle = color;
        ctx.fillRect(-4, 0, 5, 16);
        ctx.restore();

        ctx.save();
        // Right arm
        ctx.translate(screenX + 10, baseY - 34 + bodyOffset);
        ctx.rotate(isWaving ? waveAngle : (isDancing ? armAngle : 0));
        ctx.fillStyle = color;
        ctx.fillRect(-1, 0, 5, 16);
        if (isWaving) {
            // Hand wave indicator
            ctx.fillStyle = '#ffeaa7';
            ctx.beginPath();
            ctx.arc(1, -2, 4, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();

        // Head
        ctx.fillStyle = '#ffeaa7';
        ctx.beginPath();
        ctx.arc(screenX, baseY - 46 + bodyOffset, 10, 0, Math.PI * 2);
        ctx.fill();

        // Eyes based on direction
        const eyeOffX = direction === 'left' ? -4 : direction === 'right' ? 4 : 0;
        ctx.fillStyle = '#2c3e50';
        ctx.beginPath();
        ctx.arc(screenX - 3 + eyeOffX, baseY - 48 + bodyOffset, 1.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(screenX + 3 + eyeOffX, baseY - 48 + bodyOffset, 1.5, 0, Math.PI * 2);
        ctx.fill();

        // Smile
        ctx.beginPath();
        ctx.arc(screenX + eyeOffX * 0.3, baseY - 43 + bodyOffset, 3, 0, Math.PI);
        ctx.strokeStyle = '#2c3e50';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Name tag
        const tagY = baseY - 62 + bodyOffset;
        ctx.font = '600 11px Inter, sans-serif';
        ctx.textAlign = 'center';
        const textWidth = ctx.measureText(name).width;
        
        // Tag background
        ctx.fillStyle = 'rgba(0,0,0,0.6)';
        ctx.beginPath();
        ctx.roundRect(screenX - textWidth / 2 - 6, tagY - 9, textWidth + 12, 16, 4);
        ctx.fill();

        // Tag text
        ctx.fillStyle = '#fff';
        ctx.fillText(name, screenX, tagY + 3);
    }

    // Determine direction based on movement
    function getDirection(fromCol, fromRow, toCol, toRow) {
        const dc = toCol - fromCol;
        const dr = toRow - fromRow;
        if (dc > 0) return 'right';
        if (dc < 0) return 'left';
        if (dr > 0) return 'right';
        if (dr < 0) return 'left';
        return 'front';
    }

    return { draw, getDirection };
})();
