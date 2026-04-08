// ===== AFAS Hotel - Main Game =====

const Game = (() => {
    let player = null;
    let animFrame = 0;
    let selectedFurniture = null;
    let isDancing = false;
    let isWaving = false;
    let waveTimer = 0;
    let npcList = [];
    let movePath = [];
    let moveTimer = 0;

    // Edit mode state
    let editMode = false;
    let editSelectedIndex = -1;
    let isDragging = false;
    let dragStartCol = -1;
    let dragStartRow = -1;
    let hoverCol = -1;
    let hoverRow = -1;
    let customRoomCounter = 0;

    // Credits system
    let transactions = [];
    let dailyBonusClaimed = false;

    // Clothing system
    const clothingCatalog = [
        { id: 'tophat', name: 'Hoge Hoed', icon: '🎩', type: 'hat', price: 150 },
        { id: 'cap', name: 'Pet', icon: '🧢', type: 'hat', price: 75 },
        { id: 'crown', name: 'Kroon', icon: '👑', type: 'hat', price: 250 },
        { id: 'glasses', name: 'Zonnebril', icon: '🕶️', type: 'glasses', price: 60 },
        { id: 'roundglasses', name: 'Ronde Bril', icon: '👓', type: 'glasses', price: 45 },
        { id: 'shirt_red', name: 'Rood Shirt', icon: '👕', type: 'shirt', color: '#e74c3c', price: 80 },
        { id: 'shirt_gold', name: 'Goud Shirt', icon: '👕', type: 'shirt', color: '#f1c40f', price: 120 },
        { id: 'shirt_black', name: 'Zwart Shirt', icon: '👕', type: 'shirt', color: '#2c3e50', price: 80 },
        { id: 'scarf', name: 'Sjaal', icon: '🧣', type: 'scarf', price: 55 },
    ];

    // Quiz system
    const quizQuestions = [
        { q: 'In welk jaar is AFAS Software opgericht?', answers: ['1988', '1996', '2001', '1975'], correct: 0 },
        { q: 'Waar staat het AFAS Experience Center?', answers: ['Amsterdam', 'Leusden', 'Utrecht', 'Rotterdam'], correct: 1 },
        { q: 'Wat is de naam van de AFAS-oprichter?', answers: ['Ton Wolters', 'Peter de Jong', 'Jan Smit', 'Bert Habets'], correct: 0 },
        { q: 'Welk product is AFAS het meest bekend om?', answers: ['CRM Software', 'ERP Software', 'Games', 'Sociale Media'], correct: 1 },
        { q: 'Hoeveel medewerkers heeft AFAS ongeveer?', answers: ['100', '250', '500+', '50'], correct: 2 },
        { q: 'Wat is het AFAS Circus?', answers: ['Een echt circus', 'Een evenement', 'Een software product', 'Een gebouw'], correct: 1 },
        { q: 'In welke stad staat het AFAS Stadion?', answers: ['Amsterdam', 'Alkmaar', 'Den Haag', 'Eindhoven'], correct: 1 },
        { q: 'Wat is AFAS Profit?', answers: ['Een bank', 'ERP-software', 'Een winkel', 'Een game'], correct: 1 },
        { q: 'Wat is het motto van AFAS?', answers: ['Software that works', 'Samen slimmer', 'Morgen beter dan vandaag', 'Think different'], correct: 2 },
        { q: 'Welke kleur heeft het AFAS logo?', answers: ['Blauw', 'Rood', 'Groen', 'Geel'], correct: 2 },
    ];
    let quizIndex = 0;
    let quizScore = 0;
    let quizActive = false;
    let quizUsedIndices = [];

    // NPC names (AFAS-themed)
    const npcNames = ['Lisa', 'Daan', 'Sophie', 'Bas', 'Emma', 'Tim', 'Julia', 'Mark'];
    const npcColors = ['#0078D4', '#E74C3C', '#F39C12', '#9B59B6', '#1ABC9C', '#e67e22', '#2ecc71', '#e84393'];

    function init() {
        Engine.init(document.getElementById('game-canvas'));
        Chat.init();
        setupLogin();
        setupCanvas();
        setupFurniturePanel();
        setupRoomNavigator();
        setupBuildPanel();
        setupKeyboard();
    }

    function setupLogin() {
        const loginBtn = document.getElementById('login-btn');
        const usernameInput = document.getElementById('username-input');
        const colorOptions = document.querySelectorAll('.color-option');
        let selectedColor = '#00A651';

        colorOptions.forEach(opt => {
            opt.addEventListener('click', () => {
                colorOptions.forEach(o => o.classList.remove('selected'));
                opt.classList.add('selected');
                selectedColor = opt.dataset.color;
            });
        });

        loginBtn.addEventListener('click', () => {
            const name = usernameInput.value.trim();
            if (!name) {
                usernameInput.style.borderColor = '#e74c3c';
                usernameInput.focus();
                return;
            }
            startGame(name, selectedColor);
        });

        usernameInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') loginBtn.click();
            usernameInput.style.borderColor = 'rgba(255,255,255,0.1)';
        });
    }

    function startGame(name, color) {
        player = {
            name,
            color,
            col: 5,
            row: 5,
            direction: 'front',
            targetCol: 5,
            targetRow: 5,
            moving: false,
            moveProgress: 0,
            credits: 500,
            ownedClothing: [],
            wearing: {},
            shirtColor: null
        };

        document.getElementById('login-screen').style.display = 'none';
        document.getElementById('game-screen').style.display = 'flex';
        document.getElementById('user-display').textContent = name;

        // Initialize credits UI
        updateCreditsUI();
        setupWalletPanel();
        setupClothingPanel();
        setupQuiz();

        // Welcome bonus
        transactions = [];
        logTransaction('Welkomstbonus', 500);

        // Daily login bonus
        addCredits(100, 'Dagelijkse login bonus');
        dailyBonusClaimed = true;
        const bonusBtn = document.getElementById('daily-bonus-btn');
        if (bonusBtn) { bonusBtn.disabled = true; bonusBtn.textContent = '✅ Bonus al geclaimd vandaag'; }

        // Load first room
        Room.loadRoom('lobby');
        document.getElementById('room-name-display').textContent = 'Ontvangsthal';
        
        // Spawn NPCs
        spawnNPCs();

        Chat.systemMessage(`Welkom in AFAS Hotel, ${name}!`);
        Chat.systemMessage('Je hebt 600 AFAS Credits ontvangen! 🪙');
        Chat.systemMessage('Klik op een tegel om te lopen. Gebruik de knoppen onderaan voor acties.');

        Engine.resize();
        gameLoop();
    }

    function spawnNPCs() {
        npcList = [];
        const room = Room.getCurrentRoom();
        if (!room) return;

        // Spawn special NPCs if defined
        if (room.specialNPCs) {
            room.specialNPCs.forEach(snpc => {
                npcList.push({
                    name: snpc.name,
                    color: snpc.color,
                    col: snpc.col,
                    row: snpc.row,
                    direction: 'front',
                    isDancing: false,
                    isSpecial: true,
                    specialType: snpc.atPiano ? 'janvayne' : 'special',
                    moveTimer: 99999,
                    targetCol: snpc.col,
                    targetRow: snpc.row,
                    moving: false,
                    moveProgress: 0
                });
            });
        }

        const count = 2 + Math.floor(Math.random() * 3);
        for (let i = 0; i < count; i++) {
            let col, row, attempts = 0;
            do {
                col = Math.floor(Math.random() * room.cols);
                row = Math.floor(Math.random() * room.rows);
                attempts++;
            } while (!Room.isWalkable(col, row) && attempts < 50);

            if (attempts < 50) {
                npcList.push({
                    name: npcNames[i % npcNames.length],
                    color: npcColors[i % npcColors.length],
                    col,
                    row,
                    direction: 'front',
                    isDancing: Math.random() > 0.7,
                    moveTimer: Math.floor(Math.random() * 200),
                    targetCol: col,
                    targetRow: row,
                    moving: false,
                    moveProgress: 0
                });
            }
        }
    }

    function setupCanvas() {
        const canvas = Engine.getCanvas();
        
        canvas.addEventListener('mousedown', (e) => {
            const rect = canvas.getBoundingClientRect();
            const mx = e.clientX - rect.left;
            const my = e.clientY - rect.top;
            const { col, row } = Engine.toGrid(mx, my);

            if (editMode) {
                // Check if clicking on furniture
                const idx = Room.getFurnitureAt(col, row);
                if (idx >= 0) {
                    editSelectedIndex = idx;
                    isDragging = true;
                    dragStartCol = col;
                    dragStartRow = row;
                } else {
                    editSelectedIndex = -1;
                }
                return;
            }

            if (selectedFurniture) {
                // Place furniture (costs credits)
                const room = Room.getCurrentRoom();
                if (room && col >= 0 && row >= 0 && col < room.cols && row < room.rows) {
                    const item = Furniture.getCatalog().find(f => f.id === selectedFurniture);
                    const price = item?.price || 50;
                    if (!spendCredits(price, `Meubel: ${item?.name || selectedFurniture}`)) {
                        Chat.systemMessage(`Niet genoeg credits! ${item?.name} kost ${price} credits.`);
                        return;
                    }
                    Room.addFurniture(selectedFurniture, col, row);
                    Chat.systemMessage(`${item?.name || 'Meubel'} geplaatst! (-${price} credits)`);
                }
                return;
            }

            // Move player
            if (Room.isWalkable(col, row) && player) {
                movePath = findPath(player.col, player.row, col, row);
                if (movePath.length > 0) {
                    moveToNext();
                }
            }
        });

        canvas.addEventListener('mousemove', (e) => {
            const rect = canvas.getBoundingClientRect();
            const mx = e.clientX - rect.left;
            const my = e.clientY - rect.top;
            const { col, row } = Engine.toGrid(mx, my);
            hoverCol = col;
            hoverRow = row;

            if (editMode && isDragging && editSelectedIndex >= 0) {
                const room = Room.getCurrentRoom();
                if (room && col >= 0 && row >= 0 && col < room.cols && row < room.rows) {
                    Room.moveFurniture(editSelectedIndex, col, row);
                }
            }
        });

        canvas.addEventListener('mouseup', () => {
            if (isDragging) {
                isDragging = false;
                if (editSelectedIndex >= 0) {
                    Chat.systemMessage('Meubel verplaatst!');
                }
            }
        });

        canvas.addEventListener('mouseleave', () => {
            isDragging = false;
            hoverCol = -1;
            hoverRow = -1;
        });
    }

    function setupKeyboard() {
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Delete' || e.key === 'Backspace') {
                if (editMode && editSelectedIndex >= 0) {
                    const furni = Room.getFurniture();
                    if (furni[editSelectedIndex]) {
                        const name = Furniture.getCatalog().find(f => f.id === furni[editSelectedIndex].type)?.name || 'Meubel';
                        Room.removeFurniture(editSelectedIndex);
                        editSelectedIndex = -1;
                        Chat.systemMessage(`${name} verwijderd!`);
                    }
                }
            }
            if (e.key === 'Escape') {
                if (editMode) {
                    editSelectedIndex = -1;
                }
                selectedFurniture = null;
                document.querySelectorAll('.furniture-item').forEach(el => el.classList.remove('selected'));
            }
        });
    }

    function setupBuildPanel() {
        const colsSlider = document.getElementById('build-cols');
        const rowsSlider = document.getElementById('build-rows');
        const colsVal = document.getElementById('build-cols-val');
        const rowsVal = document.getElementById('build-rows-val');
        const costDisplay = document.getElementById('build-cost-display');

        function updateBuildCost() {
            const c = parseInt(colsSlider.value);
            const r = parseInt(rowsSlider.value);
            const cost = c * r * 2;
            if (costDisplay) costDisplay.textContent = `Kosten: ${cost} credits (${c}×${r}×2)`;
        }

        colsSlider.addEventListener('input', () => { colsVal.textContent = colsSlider.value; updateBuildCost(); });
        rowsSlider.addEventListener('input', () => { rowsVal.textContent = rowsSlider.value; updateBuildCost(); });

        // Floor color selection
        document.querySelectorAll('.floor-color-opt').forEach(opt => {
            opt.addEventListener('click', () => {
                document.querySelectorAll('.floor-color-opt').forEach(o => o.classList.remove('selected'));
                opt.classList.add('selected');
            });
        });
    }

    function findPath(fromCol, fromRow, toCol, toRow) {
        // Simple A* pathfinding
        const room = Room.getCurrentRoom();
        if (!room) return [];

        const key = (c, r) => `${c},${r}`;
        const open = [{ col: fromCol, row: fromRow, g: 0, h: 0, f: 0, parent: null }];
        const closed = new Set();
        const dirs = [[0, -1], [1, 0], [0, 1], [-1, 0], [1, -1], [1, 1], [-1, 1], [-1, -1]];

        while (open.length > 0) {
            open.sort((a, b) => a.f - b.f);
            const current = open.shift();
            const ck = key(current.col, current.row);

            if (current.col === toCol && current.row === toRow) {
                // Reconstruct path
                const path = [];
                let node = current;
                while (node.parent) {
                    path.unshift({ col: node.col, row: node.row });
                    node = node.parent;
                }
                return path;
            }

            closed.add(ck);

            for (const [dc, dr] of dirs) {
                const nc = current.col + dc;
                const nr = current.row + dr;
                const nk = key(nc, nr);

                if (closed.has(nk)) continue;
                if (!Room.isWalkable(nc, nr)) continue;

                // Check diagonal movement blocking
                if (dc !== 0 && dr !== 0) {
                    if (!Room.isWalkable(current.col + dc, current.row) ||
                        !Room.isWalkable(current.col, current.row + dr)) continue;
                }

                const g = current.g + (dc !== 0 && dr !== 0 ? 1.4 : 1);
                const h = Math.abs(nc - toCol) + Math.abs(nr - toRow);
                const f = g + h;

                const existing = open.find(o => o.col === nc && o.row === nr);
                if (existing && existing.g <= g) continue;

                if (existing) {
                    existing.g = g;
                    existing.f = f;
                    existing.parent = current;
                } else {
                    open.push({ col: nc, row: nr, g, h, f, parent: current });
                }
            }
        }

        return []; // No path found
    }

    function moveToNext() {
        if (movePath.length === 0 || !player) {
            player.moving = false;
            return;
        }

        const next = movePath.shift();
        player.direction = Avatar.getDirection(player.col, player.row, next.col, next.row);
        player.targetCol = next.col;
        player.targetRow = next.row;
        player.moving = true;
        player.moveProgress = 0;
    }

    function updatePlayer() {
        if (!player || !player.moving) return;

        player.moveProgress += 0.08;
        if (player.moveProgress >= 1) {
            player.col = player.targetCol;
            player.row = player.targetRow;
            player.moveProgress = 0;
            player.moving = false;
            moveToNext();
        }
    }

    function updateNPCs() {
        npcList.forEach(npc => {
            if (npc.isSpecial) return; // Special NPCs don't move

            npc.moveTimer--;

            if (npc.moving) {
                npc.moveProgress += 0.05;
                if (npc.moveProgress >= 1) {
                    npc.col = npc.targetCol;
                    npc.row = npc.targetRow;
                    npc.moveProgress = 0;
                    npc.moving = false;
                }
            } else if (npc.moveTimer <= 0) {
                // Random movement
                const room = Room.getCurrentRoom();
                if (room) {
                    const dirs = [[0, -1], [1, 0], [0, 1], [-1, 0]];
                    const [dc, dr] = dirs[Math.floor(Math.random() * dirs.length)];
                    const nc = npc.col + dc;
                    const nr = npc.row + dr;
                    if (Room.isWalkable(nc, nr)) {
                        npc.direction = Avatar.getDirection(npc.col, npc.row, nc, nr);
                        npc.targetCol = nc;
                        npc.targetRow = nr;
                        npc.moving = true;
                        npc.moveProgress = 0;
                    }
                }
                npc.moveTimer = 100 + Math.floor(Math.random() * 200);
            }
        });
    }

    // ===== CREDITS SYSTEM =====
    function getCredits() { return player ? player.credits : 0; }

    function addCredits(amount, desc) {
        if (!player) return;
        player.credits += amount;
        logTransaction(desc || 'Credits ontvangen', amount);
        updateCreditsUI();
    }

    function spendCredits(amount, desc) {
        if (!player || player.credits < amount) return false;
        player.credits -= amount;
        logTransaction(desc || 'Credits uitgegeven', -amount);
        updateCreditsUI();
        return true;
    }

    function updateCreditsUI() {
        const el = document.getElementById('credits-amount');
        const walletEl = document.getElementById('wallet-balance');
        if (el) el.textContent = player ? player.credits : 0;
        if (walletEl) walletEl.textContent = player ? player.credits : 0;

        // Pulse animation
        const badge = document.getElementById('credits-display');
        if (badge) {
            badge.classList.remove('credits-change');
            void badge.offsetWidth; // force reflow
            badge.classList.add('credits-change');
        }
    }

    function logTransaction(desc, amount) {
        transactions.unshift({ desc, amount, time: Date.now() });
        if (transactions.length > 20) transactions.pop();
        renderTransactions();
    }

    function renderTransactions() {
        const list = document.getElementById('transaction-list');
        if (!list) return;
        list.innerHTML = '';
        transactions.slice(0, 10).forEach(tx => {
            const el = document.createElement('div');
            el.className = 'transaction-item';
            const sign = tx.amount >= 0 ? '+' : '';
            const cls = tx.amount >= 0 ? 'positive' : 'negative';
            el.innerHTML = `<span class="tx-desc">${tx.desc}</span><span class="tx-amount ${cls}">${sign}${tx.amount}</span>`;
            list.appendChild(el);
        });
    }

    // ===== WALLET PANEL =====
    function setupWalletPanel() {
        // Click credits badge to open wallet
        const badge = document.getElementById('credits-display');
        if (badge) {
            badge.addEventListener('click', () => {
                toggleWalletPanel();
            });
        }
    }

    // ===== CLOTHING SYSTEM =====
    function setupClothingPanel() {
        const grid = document.getElementById('clothing-grid');
        if (!grid) return;
        clothingCatalog.forEach(item => {
            const el = document.createElement('div');
            el.classList.add('clothing-item');
            el.id = 'cloth-' + item.id;
            el.innerHTML = `
                <span class="cloth-icon">${item.icon}</span>
                <span class="cloth-name">${item.name}</span>
                <span class="cloth-price">🪙${item.price}</span>
            `;
            el.addEventListener('click', () => handleClothingClick(item, el));
            grid.appendChild(el);
        });
    }

    function handleClothingClick(item, el) {
        if (!player) return;
        const owned = player.ownedClothing.includes(item.id);
        if (!owned) {
            // Buy
            if (!spendCredits(item.price, `Kleding: ${item.name}`)) {
                Chat.systemMessage(`Niet genoeg credits voor ${item.name}! (${item.price} credits nodig)`);
                return;
            }
            player.ownedClothing.push(item.id);
            Chat.systemMessage(`${item.name} gekocht! 👕`);
        }
        // Wear/toggle
        const typeSlot = item.type; // hat, glasses, shirt, scarf
        if (player.wearing[typeSlot] === item.id) {
            delete player.wearing[typeSlot];
            Chat.systemMessage(`${item.name} uitgedaan.`);
        } else {
            player.wearing[typeSlot] = item.id;
            if (item.color) player.shirtColor = item.color;
            Chat.systemMessage(`${item.name} aangedaan! ✨`);
        }
        updateClothingUI();
    }

    function updateClothingUI() {
        clothingCatalog.forEach(item => {
            const el = document.getElementById('cloth-' + item.id);
            if (!el) return;
            const owned = player.ownedClothing.includes(item.id);
            const wearing = player.wearing[item.type] === item.id;
            el.classList.toggle('owned', owned);
            el.classList.toggle('wearing', wearing);
            // Update inner HTML
            const badge = owned ? '<span class="cloth-owned-badge">✓</span>' : '';
            const priceText = owned ? (wearing ? '👤 Aan' : 'Aandoen') : `🪙${item.price}`;
            el.innerHTML = `
                ${badge}
                <span class="cloth-icon">${item.icon}</span>
                <span class="cloth-name">${item.name}</span>
                <span class="cloth-price">${priceText}</span>
            `;
        });
    }

    // ===== QUIZ SYSTEM =====
    function setupQuiz() {
        quizUsedIndices = [];
        quizIndex = 0;
        quizScore = 0;
        quizActive = false;
    }

    function showQuizQuestion() {
        // Pick random unused question
        const available = quizQuestions.map((_, i) => i).filter(i => !quizUsedIndices.includes(i));
        if (available.length === 0 || quizIndex >= 3) {
            endQuiz();
            return;
        }
        const idx = available[Math.floor(Math.random() * available.length)];
        quizUsedIndices.push(idx);
        const q = quizQuestions[idx];

        document.getElementById('quiz-question').textContent = `Vraag ${quizIndex + 1}/3: ${q.q}`;
        document.getElementById('quiz-result').textContent = '';
        document.getElementById('quiz-next-btn').style.display = 'none';

        const answersDiv = document.getElementById('quiz-answers');
        answersDiv.innerHTML = '';
        q.answers.forEach((a, i) => {
            const btn = document.createElement('button');
            btn.className = 'quiz-answer-btn';
            btn.textContent = a;
            btn.addEventListener('click', () => handleQuizAnswer(i, q.correct, btn, answersDiv));
            answersDiv.appendChild(btn);
        });
    }

    function handleQuizAnswer(selected, correct, btn, container) {
        // Disable all buttons
        container.querySelectorAll('.quiz-answer-btn').forEach((b, i) => {
            b.disabled = true;
            if (i === correct) b.classList.add('correct');
        });

        const resultEl = document.getElementById('quiz-result');
        if (selected === correct) {
            btn.classList.add('correct');
            quizScore++;
            addCredits(50, 'Quiz: goed antwoord');
            resultEl.textContent = '✅ Correct! +50 credits';
            resultEl.style.color = '#2ecc71';
        } else {
            btn.classList.add('wrong');
            resultEl.textContent = '❌ Helaas, fout!';
            resultEl.style.color = '#e74c3c';
        }

        quizIndex++;
        if (quizIndex < 3) {
            document.getElementById('quiz-next-btn').style.display = 'block';
        } else {
            setTimeout(() => endQuiz(), 1500);
        }
    }

    function endQuiz() {
        const resultEl = document.getElementById('quiz-result');
        resultEl.style.color = '#ffd700';
        resultEl.textContent = `Quiz klaar! ${quizScore}/3 goed = ${quizScore * 50} credits verdiend 🎉`;
        document.getElementById('quiz-answers').innerHTML = '';
        document.getElementById('quiz-question').textContent = '';
        document.getElementById('quiz-next-btn').style.display = 'none';
        quizActive = false;

        setTimeout(() => {
            document.getElementById('quiz-modal').style.display = 'none';
        }, 2500);
    }

    function setupFurniturePanel() {
        const grid = document.getElementById('furniture-grid');
        Furniture.getCatalog().forEach(item => {
            const el = document.createElement('div');
            el.classList.add('furniture-item');
            el.innerHTML = `<span class="furni-icon">${item.icon}</span><span class="furni-name">${item.name}</span><span class="furni-price">🪙${item.price}</span>`;
            el.addEventListener('click', () => {
                document.querySelectorAll('.furniture-item').forEach(e => e.classList.remove('selected'));
                if (selectedFurniture === item.id) {
                    selectedFurniture = null;
                } else {
                    selectedFurniture = item.id;
                    el.classList.add('selected');
                }
            });
            grid.appendChild(el);
        });
    }

    function setupRoomNavigator() {
        const list = document.getElementById('room-list');
        Room.getRooms().forEach(room => {
            const el = document.createElement('div');
            el.classList.add('room-item');
            if (room.id === 'lobby') el.classList.add('active');
            el.innerHTML = `<h4>${room.name}</h4><p>${room.desc}</p>`;
            el.addEventListener('click', () => {
                changeRoom(room.id);
                document.querySelectorAll('.room-item').forEach(e => e.classList.remove('active'));
                el.classList.add('active');
            });
            list.appendChild(el);
        });
    }

    function changeRoom(roomId) {
        Room.loadRoom(roomId);
        const room = Room.getRoom(roomId);
        document.getElementById('room-name-display').textContent = room.name;

        // Reset player position
        player.col = Math.floor(room.cols / 2);
        player.row = Math.floor(room.rows / 2);
        player.targetCol = player.col;
        player.targetRow = player.row;
        player.moving = false;
        movePath = [];

        spawnNPCs();
        Chat.systemMessage(`Je bent naar ${room.name} gegaan.`);

        // Close navigator
        document.getElementById('room-navigator').style.display = 'none';
    }

    function gameLoop() {
        animFrame++;
        update();
        render();
        requestAnimationFrame(gameLoop);
    }

    function update() {
        updatePlayer();
        updateNPCs();
        Chat.updateBubbles();

        if (isWaving) {
            waveTimer--;
            if (waveTimer <= 0) isWaving = false;
        }
    }

    function render() {
        const ctx = Engine.getCtx();
        Engine.clear();

        // Draw room
        Room.drawRoom();

        // Draw hover highlight
        const room = Room.getCurrentRoom();
        if (room && hoverCol >= 0 && hoverRow >= 0 && hoverCol < room.cols && hoverRow < room.rows) {
            Engine.drawTile(hoverCol, hoverRow, 'rgba(0,166,81,0.15)', 'rgba(0,166,81,0.4)', true);
        }

        // Collect all drawable entities for depth sorting
        const entities = [];

        // Add furniture
        Room.getFurniture().forEach((f, idx) => {
            entities.push({ type: 'furniture', data: f, col: f.col, row: f.row, furniIndex: idx });
        });

        // Add NPCs
        npcList.forEach(npc => {
            const col = npc.moving ?
                npc.col + (npc.targetCol - npc.col) * npc.moveProgress :
                npc.col;
            const row = npc.moving ?
                npc.row + (npc.targetRow - npc.row) * npc.moveProgress :
                npc.row;
            entities.push({ type: 'npc', data: npc, col, row });
        });

        // Add player
        if (player) {
            const col = player.moving ?
                player.col + (player.targetCol - player.col) * player.moveProgress :
                player.col;
            const row = player.moving ?
                player.row + (player.targetRow - player.row) * player.moveProgress :
                player.row;
            entities.push({ type: 'player', col, row });
        }

        // Sort by depth (row + col for isometric)
        entities.sort((a, b) => (a.col + a.row) - (b.col + b.row));

        // Draw entities
        entities.forEach(entity => {
            const screen = Engine.toScreen(entity.col, entity.row);

            switch (entity.type) {
                case 'furniture':
                    Furniture.draw(ctx, entity.data, screen.x, screen.y);
                    // Draw selection indicator in edit mode
                    if (editMode && entity.furniIndex === editSelectedIndex) {
                        ctx.strokeStyle = '#00ff88';
                        ctx.lineWidth = 2;
                        ctx.setLineDash([4, 4]);
                        ctx.beginPath();
                        ctx.moveTo(screen.x, screen.y);
                        ctx.lineTo(screen.x + Engine.TILE_W / 2, screen.y + Engine.TILE_H / 2);
                        ctx.lineTo(screen.x, screen.y + Engine.TILE_H);
                        ctx.lineTo(screen.x - Engine.TILE_W / 2, screen.y + Engine.TILE_H / 2);
                        ctx.closePath();
                        ctx.stroke();
                        ctx.setLineDash([]);
                    }
                    break;
                case 'npc':
                    if (entity.data.isSpecial && entity.data.specialType === 'janvayne') {
                        Avatar.drawJanVayne(ctx, screen.x, screen.y, animFrame);
                    } else {
                        Avatar.draw(ctx, screen.x, screen.y, entity.data.color, entity.data.name,
                            entity.data.direction, entity.data.isDancing, false, animFrame);
                    }
                    break;
                case 'player':
                    Avatar.draw(ctx, screen.x, screen.y, player.shirtColor || player.color, player.name,
                        player.direction, isDancing, isWaving, animFrame, player.wearing);
                    break;
            }
        });

        // Draw chat bubbles on top
        Chat.drawBubbles(ctx);
    }

    function getPlayer() { return player; }
    function getPlayerName() { return player?.name || 'Gast'; }

    // Global functions for HTML onclick handlers
    window.toggleNavigator = () => {
        const nav = document.getElementById('room-navigator');
        nav.style.display = nav.style.display === 'none' ? 'block' : 'none';
    };

    window.toggleFurniturePanel = () => {
        const panel = document.getElementById('furniture-panel');
        panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
        if (panel.style.display === 'none') {
            selectedFurniture = null;
            document.querySelectorAll('.furniture-item').forEach(e => e.classList.remove('selected'));
        }
    };

    window.toggleEditMode = () => {
        editMode = !editMode;
        editSelectedIndex = -1;
        isDragging = false;
        const btn = document.getElementById('edit-btn');
        const indicator = document.getElementById('edit-indicator');
        btn.classList.toggle('active', editMode);
        indicator.style.display = editMode ? 'flex' : 'none';
        if (editMode) {
            Chat.systemMessage('Bewerkingsmodus AAN — Klik op meubel om te selecteren, sleep om te verplaatsen, Delete om te verwijderen.');
            // Disable furniture placement
            selectedFurniture = null;
            document.querySelectorAll('.furniture-item').forEach(e => e.classList.remove('selected'));
        } else {
            Chat.systemMessage('Bewerkingsmodus UIT.');
        }
    };

    window.toggleBuildPanel = () => {
        const panel = document.getElementById('build-panel');
        panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
    };

    window.createCustomRoom = () => {
        const nameInput = document.getElementById('build-name');
        const descInput = document.getElementById('build-desc');
        const colsSlider = document.getElementById('build-cols');
        const rowsSlider = document.getElementById('build-rows');

        const name = nameInput.value.trim() || `Kamer ${++customRoomCounter}`;
        const desc = descInput.value.trim() || 'Een zelfgebouwde kamer';
        const cols = parseInt(colsSlider.value);
        const rows = parseInt(rowsSlider.value);

        // Room costs credits based on size
        const roomCost = cols * rows * 2;
        if (!spendCredits(roomCost, `Kamer bouwen: ${name}`)) {
            Chat.systemMessage(`Niet genoeg credits! Kamer bouwen kost ${roomCost} credits (${cols}×${rows}×2).`);
            return;
        }

        // Get selected floor color
        const selectedColorOpt = document.querySelector('.floor-color-opt.selected');
        const floorColor = selectedColorOpt?.dataset.floor || '#1a3a4a';
        const strokeColor = selectedColorOpt?.dataset.stroke || '#2a5a6a';
        const wallColor = selectedColorOpt?.dataset.wall || '#0d2a3a';

        const id = 'custom_' + Date.now();
        const roomDef = {
            id, name, desc, cols, rows,
            floorColor, strokeColor, wallColor,
            furniture: []
        };

        Room.addCustomRoom(roomDef);

        // Add to room navigator
        const list = document.getElementById('room-list');
        const el = document.createElement('div');
        el.classList.add('room-item');
        el.innerHTML = `<h4>${name}</h4><p>${desc}</p>`;
        el.addEventListener('click', () => {
            changeRoom(id);
            document.querySelectorAll('.room-item').forEach(e => e.classList.remove('active'));
            el.classList.add('active');
        });
        list.appendChild(el);

        // Switch to the new room
        changeRoom(id);
        document.querySelectorAll('.room-item').forEach(e => e.classList.remove('active'));
        el.classList.add('active');

        // Close panel & reset form
        document.getElementById('build-panel').style.display = 'none';
        nameInput.value = '';
        descInput.value = '';

        Chat.systemMessage(`Kamer "${name}" aangemaakt! (-${cols * rows * 2} credits) Gebruik Meubels om in te richten.`);
    };

    window.toggleDance = () => {
        isDancing = !isDancing;
        const btn = document.getElementById('dance-btn');
        btn.classList.toggle('active', isDancing);
        if (isDancing) {
            Chat.systemMessage('Je begint te dansen! 💃');
        } else {
            Chat.systemMessage('Je stopt met dansen.');
        }
    };

    window.doWave = () => {
        isWaving = true;
        waveTimer = 90;
        Chat.systemMessage('Je zwaait! 👋');
    };

    window.toggleWalletPanel = () => {
        const panel = document.getElementById('wallet-panel');
        panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
        if (panel.style.display === 'block') {
            updateCreditsUI();
            renderTransactions();
        }
    };

    window.toggleClothingPanel = () => {
        const panel = document.getElementById('clothing-panel');
        panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
        if (panel.style.display === 'block' && player) {
            updateClothingUI();
        }
    };

    window.startQuiz = () => {
        if (quizActive) return;
        quizActive = true;
        quizIndex = 0;
        quizScore = 0;
        quizUsedIndices = [];
        document.getElementById('quiz-modal').style.display = 'flex';
        showQuizQuestion();
    };

    window.closeQuiz = () => {
        document.getElementById('quiz-modal').style.display = 'none';
        quizActive = false;
    };

    window.nextQuizQuestion = () => {
        showQuizQuestion();
    };

    window.claimDailyBonus = () => {
        if (dailyBonusClaimed) {
            Chat.systemMessage('Je hebt de dagelijkse bonus al geclaimd!');
            return;
        }
        dailyBonusClaimed = true;
        addCredits(100, 'Dagelijkse login bonus');
        Chat.systemMessage('Dagelijkse bonus geclaimd! +100 credits 🎁');
        const btn = document.getElementById('daily-bonus-btn');
        if (btn) { btn.disabled = true; btn.textContent = '✅ Bonus al geclaimd vandaag'; }
    };

    return { init, getPlayer, getPlayerName };
})();

// Start when DOM is ready
document.addEventListener('DOMContentLoaded', Game.init);
