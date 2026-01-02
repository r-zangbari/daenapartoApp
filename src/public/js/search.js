
//===>     js/search.js

class LiveSearch {
    constructor() {
        this.searchInput = document.getElementById('live-search-input');
        this.resultsContainer = document.getElementById('live-search-results');

        this.debounceTimeout = null;
        this.isLoading = false;
        
        this.init();
    }

    init() {
        if (!this.searchInput) return;

        // رویداد input برای جستجوی زنده
        this.searchInput.addEventListener('input', (e) => {
            this.handleSearch(e.target.value);
        });

        // رویداد focus
        this.searchInput.addEventListener('focus', (e) => {
            if (e.target.value.length >= 2) {
                this.resultsContainer.style.display = 'block';
            }
        });

        // بستن نتایج با کلیک بیرون
        document.addEventListener('click', (e) => {
            if (!this.searchInput.contains(e.target) && 
                !this.resultsContainer.contains(e.target)) {
                this.resultsContainer.style.display = 'none';
            }
        });

        // مدیریت کلیدهای کیبورد
        this.searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && this.resultsContainer.style.display === 'block') {
            e.preventDefault();
        }
        this.handleKeyboardNavigation(e);
        });

    }

    handleSearch(query) {
        clearTimeout(this.debounceTimeout);
        
        // مخفی کردن نتایج اگر جستجو خالی است
        if (!query || query.trim().length < 2) {
            this.resultsContainer.innerHTML = '';
            this.resultsContainer.style.display = 'none';
            return;
        }

        // دیبانس برای جلوگیری از درخواست‌های زیاد
        this.debounceTimeout = setTimeout(() => {
            this.performSearch(query);
        }, 300);
    }

    async performSearch(query) {
        this.showLoading();
        
        try {
            const response = await fetch(`/search/suggest?query=${encodeURIComponent(query)}`);
            const data = await response.json();
            
            this.displayResults(data.results);
        } catch (error) {
            console.error('Search error:', error);
            this.displayError();
        }
    }

    displayResults(results) {
        this.resultsContainer.innerHTML = '';
        
        if (results.length === 0) {
            this.resultsContainer.innerHTML = `
                <div class="search-result-item no-results">
                    <p>نتیجه‌ای یافت نشد</p>
                </div>
            `;
            this.resultsContainer.style.display = 'block';
            return;
        }

        results.forEach((result, index) => {
            const resultElement = this.createResultElement(result, index === 0);
            this.resultsContainer.appendChild(resultElement);
        });

        this.resultsContainer.style.display = 'block';
    }

    createResultElement(result, isFirst = false) {
        const div = document.createElement('div');
        div.className = 'search-result-item';
        div.tabIndex = 0;
        
        if (isFirst) {
            div.classList.add('active');
        }

        div.innerHTML = `
            <div class="search-result-content">
                <h4 class="search-result-title">${this.escapeHtml(result.title)}</h4>
                ${result.excerpt ? `<p class="search-result-excerpt">${this.escapeHtml(result.excerpt)}</p>` : ''}
                <div class="search-result-meta">
                    <span class="search-result-date">
                        ${new Date(result.createdAt).toLocaleDateString('fa-IR')}
                    </span>
                </div>
            </div>
        `;

        // رویداد کلیک
        div.addEventListener('click', () => {
            window.location.href = `/articles/${result.slug}`;

        });

        // رویدادهای کیبورد
        div.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                window.location.href = `/articles/${result.slug}`;

            }
        });

        return div;
    }

    showLoading() {
        this.resultsContainer.innerHTML = `
            <div class="search-result-item loading">
                <div class="spinner"></div>
                <p>در حال جستجو...</p>
            </div>
        `;
        this.resultsContainer.style.display = 'block';
    }

    displayError() {
        this.resultsContainer.innerHTML = `
            <div class="search-result-item error">
                <p>خطا در دریافت نتایج</p>
            </div>
        `;
    }

    handleKeyboardNavigation(e) {
        const items = this.resultsContainer.querySelectorAll('.search-result-item');
        const activeItem = this.resultsContainer.querySelector('.search-result-item.active');
        let currentIndex = Array.from(items).indexOf(activeItem);

        switch(e.key) {
            case 'ArrowDown':
                e.preventDefault();
                if (items.length > 0) {
                    if (currentIndex < items.length - 1) {
                        this.setActiveItem(items, currentIndex + 1);
                    }
                }
                break;

            case 'ArrowUp':
                e.preventDefault();
                if (items.length > 0) {
                    if (currentIndex > 0) {
                        this.setActiveItem(items, currentIndex - 1);
                    } else if (currentIndex === -1) {
                        this.setActiveItem(items, items.length - 1);
                    }
                }
                break;

            case 'Enter':
                if (activeItem) {
                    e.preventDefault();
                    activeItem.click();
                }
                break;

            case 'Escape':
                this.resultsContainer.style.display = 'none';
                break;
        }
    }

    setActiveItem(items, index) {
        items.forEach(item => item.classList.remove('active'));
        items[index].classList.add('active');
        items[index].focus();
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// مقداردهی اولیه
document.addEventListener('DOMContentLoaded', () => {
    new LiveSearch();
});