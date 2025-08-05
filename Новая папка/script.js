// Mobile menu toggle
const mobileMenu = document.getElementById('mobile-menu');
const navMenu = document.querySelector('.nav-menu');

mobileMenu.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Scroll to catalog function
function scrollToCatalog() {
    const catalog = document.getElementById('catalog');
    catalog.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Scroll to contact function
function scrollToContact() {
    const contact = document.getElementById('contact');
    contact.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Product data
const products = [
    // Гостиная (15 товаров)
    {
        id: 1,
        name: "Диван 'Комфорт'",
        category: "living",
        price: "45,000 ₽",
        description: "Удобный диван для гостиной с мягкими подушками и стильным дизайном",
        image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
    },
    {
        id: 2,
        name: "Кресло 'Уют'",
        category: "living",
        price: "18,000 ₽",
        description: "Мягкое кресло для отдыха с подлокотниками",
        image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
    },
    {
        id: 3,
        name: "Диван 'Люкс'",
        category: "living",
        price: "78,000 ₽",
        description: "Роскошный диван с кожаной обивкой и золотыми деталями",
        image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
        id: 4,
        name: "Тумба 'Модерн'",
        category: "living",
        price: "12,500 ₽",
        description: "Современная тумба с ящиками и стеклянной столешницей",
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
        id: 5,
        name: "Кресло-качалка 'Ретро'",
        category: "living",
        price: "22,000 ₽",
        description: "Классическое кресло-качалка из массива дерева",
        image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
        id: 6,
        name: "Журнальный столик 'Элегант'",
        category: "living",
        price: "15,800 ₽",
        description: "Стильный журнальный столик с металлическими ножками",
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
        id: 7,
        name: "Диван 'Мягкий'",
        category: "living",
        price: "35,000 ₽",
        description: "Мягкий диван с пушистыми подушками для максимального комфорта",
        image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
        id: 8,
        name: "Кресло 'Офис'",
        category: "living",
        price: "28,500 ₽",
        description: "Удобное кресло для домашнего офиса с высокой спинкой",
        image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
        id: 9,
        name: "Тумба 'Классик'",
        category: "living",
        price: "9,800 ₽",
        description: "Классическая тумба из натурального дерева",
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
        id: 10,
        name: "Диван 'Угловой'",
        category: "living",
        price: "65,000 ₽",
        description: "Угловой диван для большой семьи с дополнительным местом",
        image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
        id: 11,
        name: "Кресло 'Мини'",
        category: "living",
        price: "14,200 ₽",
        description: "Компактное кресло для небольших помещений",
        image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
        id: 12,
        name: "Стеллаж 'Книжный'",
        category: "living",
        price: "18,900 ₽",
        description: "Вместительный стеллаж для книг и декора",
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
        id: 13,
        name: "Диван 'Скандинавский'",
        category: "living",
        price: "42,000 ₽",
        description: "Минималистичный диван в скандинавском стиле",
        image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
        id: 14,
        name: "Кресло 'Бархат'",
        category: "living",
        price: "25,500 ₽",
        description: "Роскошное кресло с бархатной обивкой",
        image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
        id: 15,
        name: "Тумба 'Стекло'",
        category: "living",
        price: "11,800 ₽",
        description: "Современная тумба со стеклянными полками",
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },

    // Спальня (15 товаров)
    {
        id: 16,
        name: "Кровать 'Сон'",
        category: "bedroom",
        price: "35,000 ₽",
        description: "Двуспальная кровать с мягким изголовьем и удобным матрасом",
        image: "https://images.unsplash.com/photo-1505693314120-0d443867891c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
    },
    {
        id: 17,
        name: "Шкаф-купе 'Элегант'",
        category: "bedroom",
        price: "55,000 ₽",
        description: "Вместительный шкаф-купе с зеркальными дверями",
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
    },
    {
        id: 18,
        name: "Кровать 'Королевская'",
        category: "bedroom",
        price: "85,000 ₽",
        description: "Роскошная кровать с балдахином и резными деталями",
        image: "https://images.unsplash.com/photo-1505693314120-0d443867891c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
        id: 19,
        name: "Комод 'Винтаж'",
        category: "bedroom",
        price: "28,500 ₽",
        description: "Винтажный комод с резными ручками и ящиками",
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
        id: 20,
        name: "Тумба 'Ночная'",
        category: "bedroom",
        price: "8,900 ₽",
        description: "Компактная прикроватная тумба с ящиком",
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
        id: 21,
        name: "Кровать 'Односпальная'",
        category: "bedroom",
        price: "22,000 ₽",
        description: "Удобная односпальная кровать для ребенка",
        image: "https://images.unsplash.com/photo-1505693314120-0d443867891c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
        id: 22,
        name: "Шкаф 'Классический'",
        category: "bedroom",
        price: "45,000 ₽",
        description: "Классический шкаф с распашными дверями",
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
        id: 23,
        name: "Кровать 'Модерн'",
        category: "bedroom",
        price: "38,500 ₽",
        description: "Современная кровать с LED подсветкой",
        image: "https://images.unsplash.com/photo-1505693314120-0d443867891c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
        id: 24,
        name: "Комод 'Минимализм'",
        category: "bedroom",
        price: "32,000 ₽",
        description: "Минималистичный комод с гладкими поверхностями",
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
        id: 25,
        name: "Тумба 'Двойная'",
        category: "bedroom",
        price: "15,800 ₽",
        description: "Двойная прикроватная тумба с полками",
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
        id: 26,
        name: "Кровать 'Двухъярусная'",
        category: "bedroom",
        price: "42,000 ₽",
        description: "Практичная двухъярусная кровать для детей",
        image: "https://images.unsplash.com/photo-1505693314120-0d443867891c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
        id: 27,
        name: "Шкаф 'Угловой'",
        category: "bedroom",
        price: "68,000 ₽",
        description: "Угловой шкаф для экономии места",
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
        id: 28,
        name: "Кровать 'Скандинавская'",
        category: "bedroom",
        price: "29,500 ₽",
        description: "Простая и стильная кровать в скандинавском стиле",
        image: "https://images.unsplash.com/photo-1505693314120-0d443867891c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
        id: 29,
        name: "Комод 'Ретро'",
        category: "bedroom",
        price: "35,800 ₽",
        description: "Ретро комод с металлическими ручками",
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
        id: 30,
        name: "Тумба 'Светлая'",
        category: "bedroom",
        price: "12,500 ₽",
        description: "Светлая тумба с мягким закрытием ящиков",
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },

    // Кухня (10 товаров)
    {
        id: 31,
        name: "Кухонный гарнитур 'Модерн'",
        category: "kitchen",
        price: "120,000 ₽",
        description: "Современный кухонный гарнитур с качественной фурнитурой",
        image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
    },
    {
        id: 32,
        name: "Обеденный стол 'Семья'",
        category: "kitchen",
        price: "32,000 ₽",
        description: "Деревянный обеденный стол на 6 персон",
        image: "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
    },
    {
        id: 33,
        name: "Кухонный гарнитур 'Классика'",
        category: "kitchen",
        price: "95,000 ₽",
        description: "Классический кухонный гарнитур из массива дерева",
        image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
        id: 34,
        name: "Стол 'Круглый'",
        category: "kitchen",
        price: "18,500 ₽",
        description: "Круглый обеденный стол для уютных посиделок",
        image: "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
        id: 35,
        name: "Кухонный гарнитур 'Минимализм'",
        category: "kitchen",
        price: "85,000 ₽",
        description: "Минималистичный кухонный гарнитур с глянцевыми фасадами",
        image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
        id: 36,
        name: "Стол 'Раскладной'",
        category: "kitchen",
        price: "25,000 ₽",
        description: "Практичный раскладной стол для экономии места",
        image: "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
        id: 37,
        name: "Кухонный гарнитур 'Скандинавский'",
        category: "kitchen",
        price: "110,000 ₽",
        description: "Светлый кухонный гарнитур в скандинавском стиле",
        image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
        id: 38,
        name: "Стол 'Барный'",
        category: "kitchen",
        price: "15,800 ₽",
        description: "Стильный барный стол с высокими стульями",
        image: "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
        id: 39,
        name: "Кухонный гарнитур 'Люкс'",
        category: "kitchen",
        price: "180,000 ₽",
        description: "Роскошный кухонный гарнитур с мраморной столешницей",
        image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
        id: 40,
        name: "Стол 'Овальный'",
        category: "kitchen",
        price: "28,500 ₽",
        description: "Элегантный овальный стол для большой семьи",
        image: "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },

    // Офис (10 товаров)
    {
        id: 41,
        name: "Офисный стол 'Профи'",
        category: "office",
        price: "25,000 ₽",
        description: "Функциональный офисный стол с ящиками и полками",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80"
    },
    {
        id: 42,
        name: "Офисное кресло 'Комфорт'",
        category: "office",
        price: "15,000 ₽",
        description: "Эргономичное офисное кресло с регулировкой",
        image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
    },
    {
        id: 43,
        name: "Офисный стол 'Мини'",
        category: "office",
        price: "18,500 ₽",
        description: "Компактный офисный стол для небольших помещений",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80"
    },
    {
        id: 44,
        name: "Офисное кресло 'Люкс'",
        category: "office",
        price: "35,000 ₽",
        description: "Роскошное офисное кресло с кожаной обивкой",
        image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
        id: 45,
        name: "Офисный стол 'Угловой'",
        category: "office",
        price: "42,000 ₽",
        description: "Угловой офисный стол для максимального использования пространства",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80"
    },
    {
        id: 46,
        name: "Офисное кресло 'Геймер'",
        category: "office",
        price: "28,500 ₽",
        description: "Специальное кресло для геймеров с поддержкой спины",
        image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
        id: 47,
        name: "Офисный стол 'Стеклянный'",
        category: "office",
        price: "22,000 ₽",
        description: "Современный стол со стеклянной столешницей",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80"
    },
    {
        id: 48,
        name: "Офисное кресло 'Эргономик'",
        category: "office",
        price: "45,000 ₽",
        description: "Высокоэргономичное кресло с множеством настроек",
        image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
        id: 49,
        name: "Офисный стол 'Деревянный'",
        category: "office",
        price: "38,000 ₽",
        description: "Классический деревянный стол для кабинета",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80"
    },
    {
        id: 50,
        name: "Офисное кресло 'Бюджет'",
        category: "office",
        price: "8,500 ₽",
        description: "Доступное офисное кресло с базовыми функциями",
        image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    }
];

// Current filter
let currentFilter = 'all';

// Load products on page load
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    setupModal();
    setupContactForm();
});

// Load products function
function loadProducts(filter = 'all') {
    const productsGrid = document.getElementById('products-grid');
    const filteredProducts = filter === 'all' ? products : products.filter(product => product.category === filter);
    
    productsGrid.innerHTML = '';
    
    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// Create product card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.onclick = () => openProductModal(product);
    
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="product-image">
        <div class="product-info">
            <h3 class="product-title">${product.name}</h3>
            <p class="product-category">${getCategoryName(product.category)}</p>
            <p class="product-price">${product.price}</p>
            <p class="product-description">${product.description}</p>
        </div>
    `;
    
    return card;
}

// Get category name
function getCategoryName(category) {
    const categories = {
        'living': 'Гостиная',
        'bedroom': 'Спальня',
        'kitchen': 'Кухня',
        'office': 'Офис'
    };
    return categories[category] || category;
}

// Filter products by category
function filterByCategory(category) {
    currentFilter = category;
    
    // Update filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Load filtered products
    loadProducts(category);
}

// Modal functionality
function setupModal() {
    const modal = document.getElementById('product-modal');
    const closeBtn = document.querySelector('.close');
    
    closeBtn.onclick = () => {
        modal.style.display = 'none';
    };
    
    window.onclick = (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    };
}

// Open product modal
function openProductModal(product) {
    const modal = document.getElementById('product-modal');
    const modalContent = document.getElementById('modal-content');
    
    modalContent.innerHTML = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; align-items: start;">
            <img src="${product.image}" alt="${product.name}" style="width: 100%; border-radius: 10px;">
            <div>
                <h2 style="margin-bottom: 1rem; color: #2c3e50;">${product.name}</h2>
                <p style="color: #3498db; margin-bottom: 1rem;">${getCategoryName(product.category)}</p>
                <h3 style="font-size: 2rem; color: #e74c3c; margin-bottom: 1rem;">${product.price}</h3>
                <p style="color: #7f8c8d; line-height: 1.6; margin-bottom: 2rem;">${product.description}</p>
                <button onclick="orderProduct('${product.name}')" style="background: #3498db; color: white; border: none; padding: 15px 30px; border-radius: 10px; font-size: 1.1rem; cursor: pointer; transition: background 0.3s ease;">Заказать</button>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
}

// Order product function
function orderProduct(productName) {
    alert(`Спасибо за заказ! Мы свяжемся с вами по поводу товара "${productName}" в ближайшее время.`);
    document.getElementById('product-modal').style.display = 'none';
}

// Contact form functionality
function setupContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const phone = contactForm.querySelector('input[type="tel"]').value;
        const message = contactForm.querySelector('textarea').value;
        
        // Here you would typically send the data to a server
        console.log('Contact form submitted:', { name, email, phone, message });
        
        alert('Спасибо за ваше сообщение! Мы свяжемся с вами в ближайшее время.');
        contactForm.reset();
    });
}

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 4px 40px rgba(0, 0, 0, 0.15)';
        header.style.backdropFilter = 'blur(25px)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.1)';
        header.style.backdropFilter = 'blur(20px)';
    }
});

// Active navigation highlighting
function setActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', setActiveNavLink);

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.category-card, .product-card, .feature');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Add loading animation
function showLoading() {
    const productsGrid = document.getElementById('products-grid');
    productsGrid.innerHTML = '<div style="text-align: center; padding: 2rem; color: #7f8c8d;">Загрузка...</div>';
}

// Simulate loading delay
function loadProductsWithDelay(filter = 'all') {
    showLoading();
    setTimeout(() => {
        loadProducts(filter);
    }, 500);
}

// Enhanced filter function with loading
function filterByCategory(category) {
    currentFilter = category;
    
    // Update filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Load filtered products with delay
    loadProductsWithDelay(category);
} 