const timelineEntries = [
  {
    date: '2025-02-02',
    title: 'First Text Message',
    description: 'First Time I sent a text to you to try and get your attention by adding a shift and sliding in your DMs, I said "Yoo I’m working at 12-8 right on Sunday?".',
    tag: 'First Text',
  },
  {
    date: '2025-04-21',
    title: 'Volleyball Game Post Snack',
    description: 'We cooked together and discovered that our favorite recipe is easier to make when we work as a team.',
    tag: 'Hangout',
    image: '/Users/jasongiang/VScode/gf-website/images/postVolleyballSnack.PNG',
  },
  {
    date: '2025-04-21',
    title: '100 Text Messages',
    description: 'I sent you over 100 Instagram messages, responding to each and everyone of your replys.',
    tag: 'Text',
    image: '/Users/jasongiang/VScode/gf-website/images/100messagesInsta.jpg',
  },
  {
    date: '2025-06-08',
    title: 'Saw a Goddess',
    description: 'Admitted that I loved your hair style and that you looked really pretty in both English and Cantonese.',
    tag: 'Date',
    image: '/Users/jasongiang/VScode/gf-website/images/curlyHair.jpg',
  },
  {
    date: '2025-06-10',
    title: 'Admitted Feelings',
    description: 'First time we admitted our feelings for each other in person, while sitting in your car and holding hands so I could be warm.',
    tag: 'Confession',
  },
  {
    date: '2025-06-10',
    title: 'First Flowers',
    description: 'I bought flowers and gave then to you for the first time, surprsing you when you were down and helped you feel better.',
    tag: 'First',
    image: '/Users/jasongiang/VScode/gf-website/images/firstFlowers.JPG',
  },
  {
    date: '2025-06-26',
    title: 'Bought Groceries Together',
    description: 'Day we went on a Target Run and bought groceries together.',
    tag: 'Date',
    image: '/Users/jasongiang/VScode/gf-website/images/boughtGroceries.JPEG',
  },
  {
    date: '2025-06-27',
    title: 'Foodie Land Date',
    description: 'You picked me up from SF to SJ to hangout/have a date with me at Foodie Land, I was sick, but excited to go at the same time.',
    tag: 'Date',
    image: '/Users/jasongiang/VScode/gf-website/images/foodieland.JPEG',
  },
  {
    date: '2025-06-27',
    title: 'Foodie Land Post',
    description: 'After FoodieLand date, you went on to post me on your private story to your closest friends, and at the same time baited Janelle that you were dating again.',
    tag: 'Post',
    image: '/Users/jasongiang/VScode/gf-website/images/foodielandPost.PNG',
  },
  {
    date: '2025-06-30',
    title: 'First Kiss',
    description: 'First time we kissed and it was during a drinking party with friends, you were drunk.',
    tag: 'First',
  },
  {
    date: '2025-08-06',
    title: 'Japantown Date',
    description: 'We went out on our first date to Japantown together without anyone else.',
    tag: 'Date',
    image: '/Users/jasongiang/VScode/gf-website/images/dateJapantown.JPEG',
  },
  {
    date: '2025-08-06',
    title: 'Japantown Photobooth',
    description: 'During out Japantown date, we took pictures at a photobooth.',
    tag: 'Photobooth',
    image: '/Users/jasongiang/VScode/gf-website/images/photoboothJapantown.JPG',
  },
  {
    date: '2026-08-12',
    title: 'Date + Taka',
    description: 'Taka was about to go back to Japan and it was one of our last time seeing each other before he moved, so we spent time eating and talking to Taka.',
    tag: 'hangout',
    image: '/Users/jasongiang/VScode/gf-website/images/hangoutTaka.JPEG',
  },
  {
    date: '2025-08-12',
    title: 'First Keshi Concert',
    description: 'You really love Keshi and I bought tickets together to go see Keshi and starfall at the Chase Center, had a blast and it was your first concert too.',
    tag: 'First',
    image: '/Users/jasongiang/VScode/gf-website/images/keshiConcert.JPEG',
  },
  {
    date: '2025-08-30',
    title: 'First Piercing',
    description: 'First time I got a piercing, it was a small ear piercing, even though you left me to move your car, almost passed out due to huge amounts of blood coming out.',
    tag: 'First',
  },
  {
    date: '2025-10-11',
    title: 'First IKEA Date',
    description: 'You always talked about going to IKEA and that was my first time going there, lovd looking at the furniture, ate good food, and spent time with a lovely girl.',
    tag: 'Date',
    image: '/Users/jasongiang/VScode/gf-website/images/firstIKEADate.JPEG',
  },
  {
    date: '2025-10-12',
    title: 'Cafe Date',
    description: 'One of our first time trying cafes together, it was a cozy place with good coffee and pastries.',
    tag: 'Date',
    image: '/Users/jasongiang/VScode/gf-website/images/cafeDate.JPEG',
  },
  {
    date: '2025-10-13',
    title: 'Playing with BIBI',
    description: 'Kaitlyn brought her BIBI down from SJ and I played with him while she was away and got to know him better.',
    tag: 'Date',
    image: '/Users/jasongiang/VScode/gf-website/images/playingWithBIBI.JPEG',
  },
  {
    date: '2025-11-21',
    title: 'Great Mall Photobooth',
    description: 'During out date in Great Mall, we went to a photobooth to capture this memory.',
    tag: 'Photobooth',
    image: '/Users/jasongiang/VScode/gf-website/images/photoboothStones.JPG',
  },
  {
    date: '2025-11-27',
    title: 'Family Gathering',
    description: 'The very first family gathering that I went to with you and got exposed to your family and cousins.',
    tag: 'First',
    image: '/Users/jasongiang/VScode/gf-website/images/familyGathering.JPG',
  },
  {
    date: '2025-11-27',
    title: 'Post Family Gathering Date',
    description: 'After the family gathering, we went out with Chloe for a date with boba in downtown San Mateo.',
    tag: 'Date',
    image: '/Users/jasongiang/VScode/gf-website/images/daywithChloe.JPEG',
  },
  {
    date: '2025-12-09',
    title: 'USF Honors Ceremony',
    description: 'I went to go attend Kaitlyns Honors Ceremony, it was my first time attending a university honors ceremony and we chatted with her friend Jasmine, while we ate free food.',
    tag: 'Date',
    image: '/Users/jasongiang/VScode/gf-website/images/honorsCeremony.JPEG',
  },
  {
    date: '2025-12-12',
    title: 'Date In SF, for Christmas',
    description: 'During Christmas in SF, we traveled to downtown San Francisco to see the big Macy Tree and spend time exploring downtown.',
    tag: 'Date',
    image: '/Users/jasongiang/VScode/gf-website/images/dateInSF.JPEG',
  },
  {
    date: '2026-01-06',
    title: 'LA Visit',
    description: 'Drove all the way to LA to visit USC from SF and other campuses, plus got a puncture on my tire and had to replace all of them.',
    tag: 'First',
  },
  {
    date: '2026-01-11',
    title: 'Chicago Northwestern University',
    description: 'We went to Chicago together for the first timeto checkout Northwestern University to see if it was right for PT School.',
    tag: 'First',
    image: '/Users/jasongiang/VScode/gf-website/images/dateinChicago.JPEG',
  },
  {
    date: '2026-01-30',
    title: 'Stanford Date',
    description: 'My first time visiting Stanford University and we took a lot of photos together and had a great time.',
    tag: 'First',
    image: '/Users/jasongiang/VScode/gf-website/images/visitStanford.JPEG',
  },
  {
    date: '2026-02-06',
    title: 'Another SF Date',
    description: 'We went on another date in SF, exploring the pier, riding ferris wheels, doing pepsi challenege and eating Bubba Gump.',
    tag: 'Date',
    image: '/Users/jasongiang/VScode/gf-website/images/dateInSF2.JPEG',
  },
  {
    date: '2026-02-13',
    title: 'Osaka Japan Date',
    description: 'Going to Osaka via the Shinkansen for less than a day to spend time at Universal Studios and spend time with Taka, captured in the back alley of a random street.',
    tag: 'Date',
    image: '/Users/jasongiang/VScode/gf-website/images/dateInOsaka.JPEG',
  },
  {
    date: '2026-02-15',
    title: 'Hawaii Photobooth',
    description: 'During our Hawaii trip, we visited a photobooth and took pictures together, with our faces being visible outside in the mall.',
    tag: 'Photobooth',
    image: '/Users/jasongiang/VScode/gf-website/images/photoboothHawaii.JPEG',
  },
  {
    date: '2026-02-15',
    title: 'Hawaii Date',
    description: 'During our Hawaii trip, we went to the beach and capture this beautiful smile of yours where it was also my first time touching beach water like that.',
    tag: 'First',
    image: '/Users/jasongiang/VScode/gf-website/images/dateInHawaii.JPEG',
  },
  {
    date: '2026-03-06',
    title: 'Hiking Date',
    description: 'There is a hiking trail nearby my house and we went for a nice walk together, enjoying the scenery and each other company on this clear day.',
    tag: 'Date',
    image: '/Users/jasongiang/VScode/gf-website/images/hikingNearby.JPEG',
  },
  {
    date: '2026-03-14',
    title: 'Emory University Visit',
    description: 'We visited Emory University and explored the campus, attending the open house and meeting your future roommate as well as exploring Atlanta.',
    tag: 'First',
    image: '/Users/jasongiang/VScode/gf-website/images/visitEmory.JPEG',
  },
  {
    date: '2026-03-20',
    title: 'UCSC Date',
    description: 'We visited UCSC and explored the campus, but went to the boardwalk first, but unfortunately all the rides were closed so we couldn\'t ride anythings.',
    tag: 'Date',
    image: '/Users/jasongiang/VScode/gf-website/images/visitUCSC.JPEG',
  },
  {
    date: '2026-04-10',
    title: 'First Escape Room',
    description: 'We did out first escape room, barely inching out the win with a couple of minutes to spare, it was a fun experience working together to solve the puzzles and escape before the rave.',
    tag: 'First',
    image: '/Users/jasongiang/VScode/gf-website/images/firstEscapeRoom.JPEG',
  },
  {
    date: '2026-04-10',
    title: 'First Rave',
    description: 'Got invited to my first rave and it was an amazing experience, even though i was socially awkward with the other people, i had a blast dancing with you and just being with you.',
    tag: 'First',
    image: '/Users/jasongiang/VScode/gf-website/images/firstRave.JPEG',
  },
  {
    date: '2026-04-24',
    title: 'Second Escape Room',
    description: 'We attempted another Escape Room, this time in SF and the puzzles were challenging, but we explored cafe and got burritos.',
    tag: 'Date',
    image: '/Users/jasongiang/VScode/gf-website/images/secondEscapeRoom.JPEG',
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
    const [year] = entry.date.split('-').map(Number);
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
    const [year] = entry.date.split('-').map(Number);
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
  const [year, month, day] = dateString.split('-').map(Number);
  return new Date(year, month - 1, day).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function renderTimeline(entries) {
  timelineList.innerHTML = '';

  entries
    .sort((a, b) => {
      const [yearA, monthA, dayA] = a.date.split('-').map(Number);
      const dateA = new Date(yearA, monthA - 1, dayA);
      const [yearB, monthB, dayB] = b.date.split('-').map(Number);
      const dateB = new Date(yearB, monthB - 1, dayB);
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
