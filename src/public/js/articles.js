async function loadArticles() {
  try {
    const response = await fetch('/data/articles.json');
    const articles = await response.json();
    const container = document.getElementById('articles-container');

    container.innerHTML = ''; // پاک کردن محتوا

    articles.forEach(article => {
      const card = `
        <article class="article-card">
          <img src="${article.image}" alt="${article.title}" class="article-image">

          <div class="article-content">
            <p class="article-meta">
              نوشته شده توسط <strong>${article.author}</strong> در تاریخ ${article.date}
            </p>
            <h2 class="article-title">${article.title}</h2>
            <p class="article-summary">${article.summary}</p>
            <button class="read-more" onclick="window.location.href='${article.url}'">
              ادامه مطلب
            </button>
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
