document.addEventListener('DOMContentLoaded', () => {
    // Get the elements from the HTML
    const introCard = document.getElementById('intro-card');
    const nextBtn = document.getElementById('next-btn');
    const envelopeCard = document.getElementById('envelope-card');
    const openBtn = document.getElementById('open-btn');
    const noBtn = document.getElementById('no-btn');
    const messageCard = document.getElementById('message-card');
    const closeMessageBtn = document.getElementById('close-message-btn');
    const rejectionCard = document.getElementById('rejection-card');
    const againBtn = document.getElementById('again-btn');

    // When the "Next" button is clicked
    nextBtn.addEventListener('click', () => {
        introCard.classList.add('hidden');
        envelopeCard.classList.remove('hidden');
    });

    // When the "Open it" button is clicked
    openBtn.addEventListener('click', () => {
        envelopeCard.classList.add('hidden');
        messageCard.classList.remove('hidden');
    });

    // When the "No ty" button is clicked
    noBtn.addEventListener('click', () => {
        envelopeCard.classList.add('hidden');
        rejectionCard.classList.remove('hidden');
    });

    // When the "Again..?" button is clicked
    againBtn.addEventListener('click', () => {
        rejectionCard.classList.add('hidden');
        envelopeCard.classList.remove('hidden');
    });

    // When the close message button is clicked
    closeMessageBtn.addEventListener('click', () => {
        messageCard.classList.add('hidden');
        introCard.classList.remove('hidden');
    });
});