17:06:42.527 Running build in Washington, D.C., USA (East) – iad1
17:06:42.528 Build machine configuration: 2 cores, 8 GB
17:06:42.650 Cloning github.com/ATLAS7O7/telegram-powerballs-frontend (Branch: main, Commit: 55bff43)
17:06:43.164 Cloning completed: 514.000ms
17:06:43.253 Restored build cache from previous deployment (9UYiSowuHp1CkkCNdUJK4x8GQFhZ)
17:06:44.113 Running "vercel build"
17:06:44.122 Vercel CLI 68.6.0
17:06:44.662 Installing dependencies...
17:06:45.289 npm warn Unknown env config "cache-dir". This will stop working in the next major version of npm. See `npm help npmrc` for supported config options.
17:06:47.170 
17:06:47.170 up to date in 2s
17:06:47.171 
17:06:47.171 7 packages are looking for funding
17:06:47.171   run `npm fund` for details
17:06:47.171 npm warn install-scripts 1 package has install scripts not yet covered by allowScripts:
17:06:47.172 npm warn install-scripts   esbuild@0.21.5 (postinstall: node install.js)
17:06:47.172 npm warn install-scripts
17:06:47.172 npm warn install-scripts Run `npm install-scripts ls` to review, or `npm install-scripts approve <pkg>` to allow.
17:06:47.199 Running "npm run build"
17:06:47.284 npm warn Unknown env config "cache-dir". This will stop working in the next major version of npm. See `npm help npmrc` for supported config options.
17:06:47.298 
17:06:47.298 > telegram-lottery-frontend@0.0.1 build
17:06:47.298 > vite build
17:06:47.298 
17:06:47.488 vite v5.4.21 building for production...
17:06:47.540 transforming...
17:06:47.580 ✓ 3 modules transformed.
17:06:47.582 x Build failed in 66ms
17:06:47.583 error during build:
17:06:47.584 [vite:esbuild] Transform failed with 1 error:
17:06:47.584 /vercel/path0/src/App.jsx:164:2273: ERROR: Syntax error "v"
17:06:47.584 file: /vercel/path0/src/App.jsx:164:2273
17:06:47.584 
17:06:47.584 Syntax error "v"
17:06:47.584 162|    const startScratcherGame = (tier) => {
17:06:47.584 163|      if (balance < tier.gems) {
17:06:47.584 164|        showToast(`Need ${tier.gems} Gems for ${tier.title}!`, 'error'); return; }  setBalance((prev) => prev - tier.gems);  const win = tier.prizes[Math.floor(Math.random() * tier.prizes.length)]; const pattern = RANDOM_CANVAS_PATTERNS[Math.floor(Math.random() * RANDOM_CANVAS_PATTERNS.length)];  const winningNums = [Math.floor(Math.random() * 50) + 1, Math.floor(Math.random() * 50) + 1]; const playerGrid = Array.from({ length: 15 }, () => ({ num: Math.floor(Math.random() * 50) + 1, prize: win > 0 ? win : Math.floor(Math.random() * 20) + 1 }));  if (win > 0) { playerGrid[Math.floor(Math.random() * 15)] = { num: winningNums[0], prize: win }; }  const cardData = { id: 'SCR-' + Math.floor(100000 + Math.random() * 900000), tier, winAmount: win, pattern, winningNums, playerGrid };  setCurrentScratchCard(cardData); setActiveScratcher(tier); setCardRevealed(false); setScratchedPercent(0);  setTimeout(() => { initScratchCanvas(tier); }, 150); };  const initScratchCanvas = (tier) => { const canvas = canvasRef.current; if (!canvas) return;  const ctx = canvas.getContext('2d'); const width = canvas.width; const height = canvas.height;  ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = tier.topColor; ctx.fillRect(0, 0, width, height);  ctx.fillStyle = 'rgba(255, 255, 255, 0.2)'; for (let i = 0; i < 60; i++) { ctx.beginPath(); ctx.arc(Math.random() * width, Math.random() * height, Math.random() * 4 + 1, 0, Math.PI * 2); ctx.fill(); }  ctx.fillStyle = '#ffffff'; ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 6; ctx.font = '900 22px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(tier.title.toUpperCase(), width / 2, height / 2 - 10);  ctx.font = 'bold 12px sans-serif'; ctx.fillText('RUB HERE TO REVEAL WINNERS', width / 2, height / 2 + 15); ctx.shadowBlur = 0; };  const getCanvasPos = (e) => { const canvas = canvasRef.current; if (!canvas) return { x: 0, y: 0 }; const rect = canvas.getBoundingClientRect(); const clientX = e.touches ? e.touches[0].clientX : e.clientX; const clientY = e.touches ? e.touches[0].clientY : e.clientY; return { x: (clientX - rect.left) * (canvas.width / rect.width), y: (clientY - rect.top) * (canvas.height / rect.height) }; };  const scratchAt = (pos) => { const canvas = canvasRef.current; if (!canvas \vert{}\vert{} cardRevealed) return;  const ctx = canvas.getContext('2d'); ctx.globalCompositeOperation = 'destination-out'; ctx.beginPath(); ctx.arc(pos.x, pos.y, 28, 0, Math.PI * 2); ctx.fill();  checkScratched(); };  const checkScratched = () => { const canvas = canvasRef.current; if (!canvas \vert{}\vert{} cardRevealed) return;  const ctx = canvas.getContext('2d'); const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height); const pixels = imageData.data; let transparent = 0;  for (let i = 3; i < pixels.length; i += 4) { if (pixels[i] === 0) transparent++; }  const pct = Math.round((transparent / (pixels.length / 4)) * 100); setScratchedPercent(pct);  if (pct > 55 && !cardRevealed) { revealScratchResult(); } };  const revealScratchResult = () => { setCardRevealed(true); setScratchedPercent(100);  const canvas = canvasRef.current; if (canvas) { const ctx = canvas.getContext('2d'); ctx.clearRect(0, 0, canvas.width, canvas.height); }  if (currentScratchCard?.winAmount > 0) { setBalance((prev) => prev + currentScratchCard.winAmount); showToast(`🎁 YOU WON $${currentScratchCard.winAmount}! Merry Christmas!`, 'success');
17:06:47.585    |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   ^
17:06:47.586 165|      } else {
17:06:47.586 166|        showToast('Better luck on the next Rub!', 'info');
17:06:47.586 
17:06:47.586     at failureErrorWithLog (/vercel/path0/node_modules/esbuild/lib/main.js:1472:15)
17:06:47.586     at /vercel/path0/node_modules/esbuild/lib/main.js:755:50
17:06:47.586     at responseCallbacks.<computed> (/vercel/path0/node_modules/esbuild/lib/main.js:622:9)
17:06:47.586     at handleIncomingPacket (/vercel/path0/node_modules/esbuild/lib/main.js:677:12)
17:06:47.586     at Socket.readFromStdout (/vercel/path0/node_modules/esbuild/lib/main.js:600:7)
17:06:47.586     at Socket.emit (node:events:514:20)
17:06:47.586     at addChunk (node:internal/streams/readable:605:12)
17:06:47.586     at readableAddChunkPushByteMode (node:internal/streams/readable:556:3)
17:06:47.586     at Readable.push (node:internal/streams/readable:436:5)
17:06:47.586     at Pipe.onStreamRead (node:internal/stream_base_commons:194:23)
17:06:47.598 Error: [BUILD_UTILS_SPAWN_1] Command "npm run build" exited with 1
