document.addEventListener('DOMContentLoaded', ()=>{
    const btn = document.getElementById('btn-mensagem');

    btn.addEventListener('click', ()=>{
        showToast('Você recebeu muito carinho! 💌✨');
        burstHearts(btn, 10);
    });
});

function showToast(text){
    const toast = document.getElementById('toast');
    toast.textContent = text;
    toast.classList.add('show');
    setTimeout(()=>{toast.classList.remove('show')}, 2800);
}

function burstHearts(baseEl, count=8){
    const rect = baseEl.getBoundingClientRect();
    for(let i=0;i<count;i++){
        createHeart(rect, i, count);
    }
}

function createHeart(rect, i, count){
    const heart = document.createElement('div');
    heart.className = 'heart';
    document.body.appendChild(heart);

    const startX = rect.left + rect.width/2 + (Math.random()*60-30);
    const startY = rect.top + (Math.random()*10-10);
    heart.style.left = startX + 'px';
    heart.style.top = startY + 'px';
    heart.style.opacity = '0';
    heart.style.transform = `translateY(0) scale(${0.8 + Math.random()*0.6}) rotate(${Math.random()*40-20}deg)`;

    // Força reflow
    void heart.offsetWidth;

    const dx = (Math.random()*120 - 60) * (i/count);
    const dy = -120 - Math.random()*80;
    const dur = 1000 + Math.random()*600;

    heart.style.transition = `transform ${dur}ms cubic-bezier(.2,.8,.2,1), opacity ${dur}ms linear`;
    heart.style.opacity = '1';
    heart.style.transform = `translate(${dx}px, ${dy}px) scale(${0.8 + Math.random()*0.8}) rotate(${Math.random()*50-25}deg)`;

    setTimeout(()=>{
        heart.style.opacity = '0';
    }, dur-180);

    setTimeout(()=>{heart.remove()}, dur+200);
}

