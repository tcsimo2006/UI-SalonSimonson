let selService = '';
let selPrice = '';

function toggleSub(subId) {
    const sub = document.getElementById(subId);
    const btn = sub.previousElementSibling;
    const isOpen = sub.classList.contains('open')
    document.querySelectorAll('.sc-sub').forEach(s => s.classList.remove('open'));
    document.querySelectorAll('.toggle-sub').forEach(b => b.textContent = "View Options")
    if (!isOpen){
        sub.classList.add('open');
        btn.textContent = "Hide Options"
    }
}

function selectCategory(card, name, subId){
    document.querySelectorAll('.service-card').forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
    selService = name;
    selPrice = '';
    toggleSub(subId);
}

function pickSub(el, cardId, name, price){
    const card = document.getElementById(cardId);
    document.querySelectorAll('.service-card').forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
    document.querySelectorAll('.sub-option').forEach(o => o.classList.remove('chosen'));
    el.classList.add('chosen');
    selService = name;
    selPrice = price;
}
document.querySelector('.btnSubmit').addEventListener('click', () => goToStep(2));
function goToStep(step) {
    if (step === 3) {
        const d = document.getElementById('dateInput').value;
        document.getElementById('c-service').textContent = selService || '—';
        document.getElementById('c-price').textContent = selPrice || '—';
        document.getElementById('c-date').textContent = d ? new Date(d + 'T12:00:00').toLocaleDateString('en-CA', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : '—';
        document.getElementById('c-time').textContent = document.getElementById('timeInput').value || '—';
        document.getElementById('c-stylist').textContent = document.getElementById('stylistInput').value || 'No preference';
        document.getElementById('c-name').textContent = document.getElementById('fname').value || '—';
        document.getElementById('c-email').textContent = document.getElementById('femail').value || '—';
    }
    document.querySelectorAll('.bookStep').forEach(s => s.style.display ='none');
    document.getElementById('bookStep' + step).style.display = 'block';
    [1, 2, 3].forEach(i => {
        const el = document.getElementById('step' + i);
        el.classList.remove('active', 'done');
        if (i === step) el.classList.add('active');
        if (i < step) el.classList.add('done');
    });
}
function confirmBooking() {
    document.querySelectorAll('.bookingStep').forEach(s => s.style.display = 'none');
    document.getElementById('bookStep4').style.display = 'block';
    [1, 2, 3].forEach(i => {
        document.getElementById('step' + i).className = 'step done';
    });
}