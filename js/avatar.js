// ===== AFAS Hotel - Avatar System =====

const Avatar = (() => {
    function draw(ctx, screenX, screenY, color, name, direction, isDancing, isWaving, animFrame, accessories) {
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

        // ===== Accessories =====
        if (accessories) {
            // Hat
            if (accessories.hat === 'tophat') {
                ctx.fillStyle = '#1a1a2e';
                ctx.fillRect(screenX - 8, baseY - 62 + bodyOffset, 16, 6);
                ctx.fillRect(screenX - 5, baseY - 76 + bodyOffset, 10, 16);
                ctx.fillStyle = '#2a2a3e';
                ctx.fillRect(screenX - 5, baseY - 68 + bodyOffset, 10, 2);
            } else if (accessories.hat === 'cap') {
                ctx.fillStyle = '#3498db';
                ctx.beginPath();
                ctx.arc(screenX, baseY - 52 + bodyOffset, 10, Math.PI, 0);
                ctx.fill();
                ctx.fillRect(screenX - 2, baseY - 52 + bodyOffset, 14, 3);
            } else if (accessories.hat === 'crown') {
                ctx.fillStyle = '#ffd700';
                ctx.fillRect(screenX - 8, baseY - 58 + bodyOffset, 16, 5);
                // Crown points
                for (let i = -6; i <= 6; i += 4) {
                    ctx.beginPath();
                    ctx.moveTo(screenX + i - 2, baseY - 58 + bodyOffset);
                    ctx.lineTo(screenX + i, baseY - 64 + bodyOffset);
                    ctx.lineTo(screenX + i + 2, baseY - 58 + bodyOffset);
                    ctx.fill();
                }
                // Gem
                ctx.fillStyle = '#e74c3c';
                ctx.beginPath();
                ctx.arc(screenX, baseY - 56 + bodyOffset, 2, 0, Math.PI * 2);
                ctx.fill();
            }

            // Glasses
            if (accessories.glasses === 'glasses') {
                ctx.strokeStyle = '#1a1a1a';
                ctx.lineWidth = 1.5;
                ctx.fillStyle = 'rgba(0,0,0,0.4)';
                // Left lens
                ctx.beginPath();
                ctx.ellipse(screenX - 4 + eyeOffX, baseY - 48 + bodyOffset, 4, 3, 0, 0, Math.PI * 2);
                ctx.fill(); ctx.stroke();
                // Right lens
                ctx.beginPath();
                ctx.ellipse(screenX + 4 + eyeOffX, baseY - 48 + bodyOffset, 4, 3, 0, 0, Math.PI * 2);
                ctx.fill(); ctx.stroke();
                // Bridge
                ctx.beginPath();
                ctx.moveTo(screenX + eyeOffX, baseY - 48 + bodyOffset);
                ctx.lineTo(screenX + eyeOffX, baseY - 48 + bodyOffset);
                ctx.stroke();
            } else if (accessories.glasses === 'roundglasses') {
                ctx.strokeStyle = '#8B7355';
                ctx.lineWidth = 1.2;
                ctx.beginPath();
                ctx.arc(screenX - 4 + eyeOffX, baseY - 48 + bodyOffset, 3, 0, Math.PI * 2);
                ctx.stroke();
                ctx.beginPath();
                ctx.arc(screenX + 4 + eyeOffX, baseY - 48 + bodyOffset, 3, 0, Math.PI * 2);
                ctx.stroke();
                ctx.beginPath();
                ctx.moveTo(screenX - 1 + eyeOffX, baseY - 48 + bodyOffset);
                ctx.lineTo(screenX + 1 + eyeOffX, baseY - 48 + bodyOffset);
                ctx.stroke();
            }

            // Scarf
            if (accessories.scarf) {
                ctx.fillStyle = '#e74c3c';
                ctx.fillRect(screenX - 8, baseY - 36 + bodyOffset, 16, 4);
                ctx.fillRect(screenX + 4, baseY - 36 + bodyOffset, 4, 10);
            }
        }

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

    // Draw Jan Vayne - special NPC with long grey hair, sweater, sitting at piano
    function drawJanVayne(ctx, screenX, screenY, animFrame) {
        const baseY = screenY + Engine.TILE_H / 2;
        const bob = Math.sin(animFrame * 0.08) * 1.5; // Gentle piano playing bob

        // Shadow
        ctx.beginPath();
        ctx.ellipse(screenX, baseY + 2, 14, 6, 0, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0,0,0,0.3)';
        ctx.fill();

        // Legs (seated)
        ctx.fillStyle = '#2c3e50';
        ctx.fillRect(screenX - 6, baseY - 10, 5, 12);
        ctx.fillRect(screenX + 1, baseY - 10, 5, 12);

        // Body - dark sweater/trui
        ctx.fillStyle = '#3a3a4a';
        ctx.beginPath();
        ctx.roundRect(screenX - 10, baseY - 30 + bob, 20, 22, 3);
        ctx.fill();
        // Sweater collar
        ctx.fillStyle = '#4a4a5a';
        ctx.beginPath();
        ctx.arc(screenX, baseY - 30 + bob, 6, Math.PI, 0);
        ctx.fill();

        // Arms - reaching forward to piano keys
        const armBob = Math.sin(animFrame * 0.15) * 2;
        ctx.fillStyle = '#3a3a4a';
        // Left arm
        ctx.save();
        ctx.translate(screenX - 10, baseY - 26 + bob);
        ctx.rotate(-0.4);
        ctx.fillRect(-3, 0, 5, 14);
        // Hand
        ctx.fillStyle = '#e8d5b5';
        ctx.beginPath();
        ctx.arc(0, 14 + armBob, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        // Right arm
        ctx.save();
        ctx.translate(screenX + 10, baseY - 26 + bob);
        ctx.rotate(0.4);
        ctx.fillStyle = '#3a3a4a';
        ctx.fillRect(-2, 0, 5, 14);
        ctx.fillStyle = '#e8d5b5';
        ctx.beginPath();
        ctx.arc(1, 14 - armBob, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Head
        ctx.fillStyle = '#e8d5b5';
        ctx.beginPath();
        ctx.arc(screenX, baseY - 38 + bob, 10, 0, Math.PI * 2);
        ctx.fill();

        // Long grey hair
        ctx.fillStyle = '#aaa';
        // Hair on top
        ctx.beginPath();
        ctx.arc(screenX, baseY - 42 + bob, 11, Math.PI, 0);
        ctx.fill();
        // Long hair sides falling down
        ctx.fillRect(screenX - 12, baseY - 40 + bob, 4, 22);
        ctx.fillRect(screenX + 8, baseY - 40 + bob, 4, 22);
        // Hair back
        ctx.fillStyle = '#999';
        ctx.fillRect(screenX - 8, baseY - 32 + bob, 16, 8);

        // Eyes (looking down at keys)
        ctx.fillStyle = '#2c3e50';
        ctx.beginPath();
        ctx.arc(screenX - 3, baseY - 37 + bob, 1.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(screenX + 3, baseY - 37 + bob, 1.5, 0, Math.PI * 2);
        ctx.fill();

        // Slight smile
        ctx.beginPath();
        ctx.arc(screenX, baseY - 34 + bob, 3, 0.1, Math.PI - 0.1);
        ctx.strokeStyle = '#2c3e50';
        ctx.lineWidth = 0.8;
        ctx.stroke();

        // Name tag
        const tagY = baseY - 56 + bob;
        ctx.font = '600 11px Inter, sans-serif';
        ctx.textAlign = 'center';
        const name = 'Jan Vayne';
        const textWidth = ctx.measureText(name).width;

        ctx.fillStyle = 'rgba(0,0,0,0.7)';
        ctx.beginPath();
        ctx.roundRect(screenX - textWidth / 2 - 6, tagY - 9, textWidth + 12, 16, 4);
        ctx.fill();

        // Star icon
        ctx.fillStyle = '#ffd700';
        ctx.font = '8px sans-serif';
        ctx.fillText('⭐', screenX - textWidth / 2 - 2, tagY + 3);

        ctx.fillStyle = '#ffd700';
        ctx.font = '600 11px Inter, sans-serif';
        ctx.fillText(name, screenX + 4, tagY + 3);

        // Music notes floating
        ctx.font = '12px sans-serif';
        ctx.fillStyle = 'rgba(255,255,255,0.4)';
        const noteY1 = baseY - 60 + Math.sin(animFrame * 0.05) * 8;
        const noteX1 = screenX + 14 + Math.sin(animFrame * 0.03) * 4;
        ctx.fillText('♪', noteX1, noteY1);
        const noteY2 = baseY - 68 + Math.cos(animFrame * 0.04) * 6;
        const noteX2 = screenX - 10 + Math.cos(animFrame * 0.035) * 3;
        ctx.fillText('♫', noteX2, noteY2);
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

    return { draw, drawJanVayne, getDirection };
})();
