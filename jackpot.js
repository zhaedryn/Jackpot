
// jackpot.js — comportamento simples do mini-jackpot
(function(){
	const symbols = ["7️⃣","🍒","🔔","⭐","BAR","🎲"];
	const spinBtn = document.getElementById('spinBtn');
	const reels = [document.getElementById('reel0'), document.getElementById('reel1'), document.getElementById('reel2')];
	const creditsEl = document.getElementById('credits');
	const messageEl = document.getElementById('message');

	let credits = 100;
	let spinning = false;

	function randSym(){ return symbols[Math.floor(Math.random()*symbols.length)]; }

	function setMessage(text, timeout){
		messageEl.textContent = text || "";
		if(timeout) setTimeout(()=>{ if(messageEl.textContent===text) messageEl.textContent = '' }, timeout);
	}

	function spin(){
		if(spinning) return;
		if(credits <= 0){ setMessage('Sem créditos — recarregue para jogar.'); return; }
		spinning = true;
		spinBtn.disabled = true;
		setMessage('Girando...');
		credits -= 1; creditsEl.textContent = credits;

		const intervals = [];
		const final = [];

		// animação simulada: atualizar símbolos rapidamente e parar sequencialmente
		for(let i=0;i<reels.length;i++){
			const el = reels[i];
			el.classList.remove('winner');
			let it = setInterval(()=>{ el.textContent = randSym(); }, 80);
			intervals.push(it);
		}

		// paradas em tempos escalonados
		const stopTimes = [900, 1200, 1500];
		stopTimes.forEach((t, idx)=>{
			setTimeout(()=>{
				clearInterval(intervals[idx]);
				const sym = randSym();
				reels[idx].textContent = sym;
				final[idx] = sym;

				// se for último, avaliar resultado
				if(idx === reels.length-1){
					evaluate(final);
					spinning = false;
					spinBtn.disabled = false;
				}
			}, t);
		});
	}

	function evaluate(final){
		const allSame = final.every(v => v === final[0]);
		if(allSame){
			// vitória
			credits += 500;
			creditsEl.textContent = credits;
			reels.forEach(r=>r.classList.add('winner'));
			setMessage('JACKPOT! Kinji Hakari aprova — Vitória massiva! +500 créditos', 6000);
		} else if(new Set(final).size === 2){
			credits += 20; creditsEl.textContent = credits;
			setMessage('Pequena vitória — Kinji diz: bom trabalho! +20 créditos', 4000);
		} else {
			setMessage('Não foi dessa vez. Tente novamente!');
		}
	}

	// inicializa símbolos
	reels.forEach((r)=> r.textContent = randSym());

	spinBtn.addEventListener('click', spin);

	// acessibilidade: enter ou espaço enquanto o botão tem foco
	spinBtn.addEventListener('keyup', (e)=>{ if(e.key === 'Enter' || e.key === ' ') spin(); });

})();
