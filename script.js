
const loader = document.querySelector('.loader');
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
const toast = document.getElementById('toast');

window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hide'), 900);
});

menuBtn.addEventListener('click', () => {
    nav.classList.toggle('show');
    menuBtn.textContent = nav.classList.contains('show') ? '✕' : '☰';
});

document.querySelectorAll('#nav a').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('show');
        menuBtn.textContent = '☰';
    });
});

document.querySelectorAll('.filter').forEach(button => {
    button.addEventListener('click', () => {
        document.querySelectorAll('.filter').forEach(item => {
            item.classList.remove('active');
        });

        button.classList.add('active');

        document.querySelectorAll('.course-card').forEach(card => {
            card.style.display =
                button.dataset.filter === 'all' ||
                card.dataset.category === button.dataset.filter
                ? '' : 'none';
        });
    });
});

let toastTimer;

function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}

document.querySelectorAll('.course-btn').forEach(button => {
    button.addEventListener('click', () => {
        const card = button.closest('.course-card');
        const name = card.querySelector('h3').textContent;

        button.textContent = '✓ Siz yozildingiz';
        button.style.background = '#A5FF00';
        button.style.color = '#111';
        button.style.borderColor = '#A5FF00';
        button.disabled = true;

        showToast(name + ' kursiga yozildingiz!');
    });
});

let reviewIndex = 0;
const reviewGrid = document.getElementById('reviewGrid');
const reviews = [...reviewGrid.children];

function updateReviews() {
    const mobile = window.innerWidth <= 750;

    reviews.forEach((review, index) => {
        if (mobile) {
            review.style.display = index === reviewIndex ? 'block' : 'none';
        } else {
            review.style.display = 'block';
        }
    });

    if (!mobile) {
        reviews.forEach((review, index) => {
            review.classList.toggle('featured-review', index === reviewIndex);
        });
    }
}

document.getElementById('nextReview').addEventListener('click', () => {
    reviewIndex = (reviewIndex + 1) % reviews.length;
    updateReviews();
});

document.getElementById('prevReview').addEventListener('click', () => {
    reviewIndex = (reviewIndex - 1 + reviews.length) % reviews.length;
    updateReviews();
});

window.addEventListener('resize', updateReviews);
updateReviews();

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.12
});

document.querySelectorAll(
    '.course-card, .stat, .instructor, .review-card, .feature, .progress-card'
).forEach(item => {
    observer.observe(item);
});
