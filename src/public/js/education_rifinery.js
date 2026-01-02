async function loadArticles() {
  try {
    const response = await fetch('/data/education_rifinery.json');
    const articles = await response.json();
    const container = document.getElementById('rifinery-container');

    container.innerHTML = ''; // پاک کردن محتوا

    articles.forEach(article => {
      const card = `
        <article class="article-card">
          <div class="Education_Links">
            <a href="${article.url}">
        
              <span>${article.title}</span>

              <img src="${article.imag}" alt="${article.alt}">

             </a>
          </div>
        </article>
      `;
      container.insertAdjacentHTML('beforeend', card);
    });

  } catch (error) {
    console.error('❌ خطا در بارگذاری مقالات:', error);
    document.getElementById('articles-container').innerHTML = '<p>خطا در بارگذاری مقالات</p>';
  }
}

document.addEventListener('DOMContentLoaded', loadArticles);




