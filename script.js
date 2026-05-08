const timelineEntries = [
  {
    date: '2025-02-02',
    title: 'First Text Message',
    description: 'First Time I sent a text to you to try and get your attention by adding a shift and sliding in your DMs, I said "Yoo I’m working at 12-8 right on Sunday?".',
    tag: 'First Text',
    image: '../images/first-text.jpg',
  },
  {
    date: '2025-04-21',
    title: 'Volleyball Game Post Snack',
    description: 'We cooked together and discovered that our favorite recipe is easier to make when we work as a team.',
    tag: 'Hangout',
    image: '../images/volleyball-snack.jpg',
  },
  {
    date: '2025-06-10',
    title: 'Admitted Feelings',
    description: 'First time we admitted our feelings for each other in person, while sitting in your car and holding hands so I could be warm.',
    tag: 'Confession',
    image: '../images/admitted-feelings.jpg',
  },
  {
    date: '2025-06-30',
    title: 'First Kiss',
    description: 'First time we kissed and it was during a drinking party with friends, you were drunk.',
    tag: 'First',
    image: '../images/first-kiss.jpg',
  },
  {
    date: '2025-06-27',
    title: 'Foodie Land Date',
    description: 'You picked me up from SF to SJ to hangout/have a date with me at Foodie Land, I was sick, but excited to go at the same time.',
    tag: 'Date',
    image: '/Users/jasongiang/VScode/gf-website/images/foodieland.JPEG',
  },
  {
    date: '2025-06-30',
    title: 'First Piercing',
    description: 'First time I got a piercing, it was a small ear piercing, even though you left me to move your car, almost passed out due to huge amounts of blood coming out.',
    tag: 'First',
    image: '../images/first-piercing.jpg',
  },
];

const timelineList = document.getElementById('timelineList');
const yearFilter = document.getElementById('yearFilter');
const tagFilters = document.getElementById('tagFilters');
const sortFilter = document.getElementById('sortFilter');

let currentYearFilter = '';
let currentTagFilters = new Set();
let currentSort = 'newest';

function getUniqueYears(entries) {
  const years = new Set();
  entries.forEach(entry => {
    const year = new Date(entry.date).getFullYear();
    years.add(year);
  });
  return Array.from(years).sort();
}

function getUniqueTags(entries) {
  const tags = new Set();
  entries.forEach(entry => tags.add(entry.tag));
  return Array.from(tags).sort();
}

function populateFilters() {
  // Populate year filter
  const years = getUniqueYears(timelineEntries);
  years.forEach(year => {
    const option = document.createElement('option');
    option.value = year;
    option.textContent = year;
    yearFilter.appendChild(option);
  });

  // Populate tag filters
  const tags = getUniqueTags(timelineEntries);
  tags.forEach(tag => {
    const label = document.createElement('label');
    label.className = 'tag-checkbox';
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.value = tag;
    const span = document.createElement('span');
    span.textContent = tag;
    label.appendChild(checkbox);
    label.appendChild(span);
    tagFilters.appendChild(label);
  });
}

function filterEntries() {
  return timelineEntries.filter(entry => {
    const year = new Date(entry.date).getFullYear();
    const yearMatch = !currentYearFilter || year === parseInt(currentYearFilter);
    const tagMatch = currentTagFilters.size === 0 || currentTagFilters.has(entry.tag);
    return yearMatch && tagMatch;
  });
}

function updateTimeline() {
  const filteredEntries = filterEntries();
  renderTimeline(filteredEntries);
}

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function renderTimeline(entries) {
  timelineList.innerHTML = '';

  entries
    .sort((a, b) => {
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      return currentSort === 'oldest' 
        ? dateA - dateB 
        : dateB - dateA;
    })
    .forEach((entry) => {
      const card = document.createElement('article');
      card.className = 'timeline-card';

      card.innerHTML = `
        <div class="timeline-content">
          <div class="date">${formatDate(entry.date)}</div>
          <h3>${entry.title}</h3>
          <p>${entry.description}</p>
          <span class="tag">${entry.tag}</span>
        </div>
        ${entry.image ? `<div class="timeline-image-section"><img src="${entry.image}" alt="${entry.title}" class="timeline-image" data-image-url="${entry.image}"></div>` : ''}
      `;

      timelineList.appendChild(card);
    });

  // Add click handlers to images
  document.querySelectorAll('.timeline-image').forEach(img => {
    img.addEventListener('click', () => {
      openModal(img.dataset.imageUrl);
    });
  });
}

function openModal(imageUrl) {
  const modal = document.getElementById('imageModal');
  const modalImage = document.getElementById('modalImage');
  modalImage.src = imageUrl;
  modal.style.display = 'flex';
}

function closeModal() {
  const modal = document.getElementById('imageModal');
  modal.style.display = 'none';
}

// Modal event listeners
document.querySelector('.close').addEventListener('click', closeModal);

window.addEventListener('click', (event) => {
  const modal = document.getElementById('imageModal');
  if (event.target === modal) {
    closeModal();
  }
});

populateFilters();

yearFilter.addEventListener('change', (e) => {
  currentYearFilter = e.target.value;
  updateTimeline();
});

tagFilters.addEventListener('change', (e) => {
  if (e.target.type === 'checkbox') {
    if (e.target.checked) {
      currentTagFilters.add(e.target.value);
    } else {
      currentTagFilters.delete(e.target.value);
    }
    updateTimeline();
  }
});

sortFilter.addEventListener('change', (e) => {
  currentSort = e.target.value;
  updateTimeline();
});

updateTimeline();
