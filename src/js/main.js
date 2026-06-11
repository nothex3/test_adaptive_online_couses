const COURSES = [
  {
    id: 1,
    title: 'The Ultimate Google Ads Training Course',
    category: 'Marketing',
    price: 100,
    author: 'Jerome Bell',
    image: './assets/images/course-01.png',
  },
  {
    id: 2,
    title: 'Product Management Fundamentals',
    category: 'Management',
    price: 480,
    author: 'Marvin McKinney',
    image: './assets/images/course-02.png',
  },
  {
    id: 3,
    title: 'HR Management and Analytics',
    category: 'HR & Recruiting',
    price: 200,
    author: 'Leslie Alexander Li',
    image: './assets/images/course-03.png',
  },
  {
    id: 4,
    title: 'Brand Management & PR Communications',
    category: 'Marketing',
    price: 530,
    author: 'Kristin Watson',
    image: './assets/images/course-04.png',
  },
  {
    id: 5,
    title: 'Graphic Design Basic',
    category: 'Design',
    price: 500,
    author: 'Guy Hawkins',
    image: './assets/images/course-05.png',
  },
  {
    id: 6,
    title: 'Business Development Management',
    category: 'Management',
    price: 400,
    author: 'Dianne Russell',
    image: './assets/images/course-06.png',
  },
  {
    id: 7,
    title: 'Highload Software Architecture',
    category: 'Development',
    price: 600,
    author: 'Brooklyn Simmons',
    image: './assets/images/course-07.png',
  },
  {
    id: 8,
    title: 'Human Resources – Selection and Recruitment',
    category: 'HR & Recruiting',
    price: 150,
    author: 'Kathryn Murphy',
    image: './assets/images/course-08.png',
  },
  {
    id: 9,
    title: 'User Experience. Human-centered Design',
    category: 'Design',
    price: 240,
    author: 'Cody Fisher',
    image: './assets/images/course-09.png',
  },
  {
    id: 10,
    title: 'Social Media Marketing Strategy',
    category: 'Marketing',
    price: 320,
    author: 'Jane Cooper',
    image: './assets/images/course-01.png',
  },
  {
    id: 11,
    title: 'Technical Recruiting for IT Teams',
    category: 'HR & Recruiting',
    price: 280,
    author: 'Eleanor Pena',
    image: './assets/images/course-08.png',
  },
  {
    id: 12,
    title: 'Frontend Architecture Fundamentals',
    category: 'Development',
    price: 450,
    author: 'Ronald Richards',
    image: './assets/images/course-07.png',
  },
  {
    id: 13,
    title: 'Content Marketing Essentials',
    category: 'Marketing',
    price: 210,
    author: 'Courtney Henry',
    image: './assets/images/course-04.png',
  },
  {
    id: 14,
    title: 'HR Analytics with Excel',
    category: 'HR & Recruiting',
    price: 180,
    author: 'Cameron Williamson',
    image: './assets/images/course-03.png',
  },
  {
    id: 15,
    title: 'Agile Product Ownership',
    category: 'Management',
    price: 360,
    author: 'Albert Flores',
    image: './assets/images/course-02.png',
  },
  {
    id: 16,
    title: 'REST API Integration Basics',
    category: 'Development',
    price: 390,
    author: 'Wade Warren',
    image: './assets/images/course-09.png',
  },
  {
    id: 17,
    title: 'Employer Brand Management',
    category: 'HR & Recruiting',
    price: 230,
    author: 'Jenny Wilson',
    image: './assets/images/course-06.png',
  },
];

const CATEGORY_ORDER = ['All', 'Marketing', 'Management', 'HR & Recruiting', 'Design', 'Development'];
const INITIAL_VISIBLE_COURSES = 9;
const LOAD_STEP = 8;

const filtersElement = document.querySelector('#courses-filters');
const gridElement = document.querySelector('#courses-grid');
const searchElement = document.querySelector('#courses-search');
const loadButton = document.querySelector('#courses-load');
const emptyElement = document.querySelector('#courses-empty');

let activeCategory = 'All';
let searchQuery = '';
let visibleCoursesCount = INITIAL_VISIBLE_COURSES;

const getCategoryCount = (category) => {
  if (category === 'All') {
    return COURSES.length;
  }

  return COURSES.filter((course) => course.category === category).length;
};

const createFilterButton = (category) => {
  const button = document.createElement('button');
  const isActive = category === activeCategory;

  button.className = `courses__filter${isActive ? ' courses__filter--active' : ''}`;
  button.type = 'button';
  button.dataset.category = category;
  button.setAttribute('aria-pressed', String(isActive));
  button.innerHTML = `${category} <sup>${getCategoryCount(category)}</sup>`;

  return button;
};

const renderFilters = () => {
  filtersElement.innerHTML = '';

  CATEGORY_ORDER.forEach((category) => {
    filtersElement.append(createFilterButton(category));
  });
};

const getFilteredCourses = () => {
  return COURSES.filter((course) => {
    const matchesCategory = activeCategory === 'All' || course.category === activeCategory;
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase().trim());

    return matchesCategory && matchesSearch;
  });
};

const createCourseCard = (course) => {
  return `
    <article class="course-card" data-category="${course.category}">
      <div class="course-card__media">
        <img class="course-card__image" src="${course.image}" alt="${course.title}" loading="lazy" />
      </div>

      <div class="course-card__body">
        <span class="course-card__category course-card__category--${course.category.toLowerCase().replaceAll(' & ', '-').replaceAll(' ', '-')}">${course.category}</span>
        <h2 class="course-card__title">${course.title}</h2>
        <p class="course-card__meta">
          <span class="course-card__price">$${course.price}</span>
          <span class="course-card__separator">|</span>
          <span class="course-card__author">by ${course.author}</span>
        </p>
      </div>
    </article>
  `;
};

const renderCourses = () => {
  const filteredCourses = getFilteredCourses();
  const visibleCourses = filteredCourses.slice(0, visibleCoursesCount);

  gridElement.innerHTML = visibleCourses.map(createCourseCard).join('');

  emptyElement.hidden = filteredCourses.length !== 0;
  loadButton.hidden = filteredCourses.length <= visibleCoursesCount;
};

const updateCatalog = () => {
  renderFilters();
  renderCourses();
};

filtersElement.addEventListener('click', (event) => {
  const filterButton = event.target.closest('.courses__filter');

  if (!filterButton) {
    return;
  }

  activeCategory = filterButton.dataset.category;
  visibleCoursesCount = INITIAL_VISIBLE_COURSES;
  updateCatalog();
});

searchElement.addEventListener('input', (event) => {
  searchQuery = event.target.value;
  visibleCoursesCount = INITIAL_VISIBLE_COURSES;
  renderCourses();
});

loadButton.addEventListener('click', () => {
  visibleCoursesCount += LOAD_STEP;
  renderCourses();
});

updateCatalog();
