// كود JavaScript للموقع الإلكتروني

// الانتقال السلس عند النقر على روابط التنقل
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// إظهار/إخفاء القائمة في الجوال
const mobileMenuBtn = document.querySelector('.mobile-menu');
const navLinks = document.querySelector('.nav-links');

mobileMenuBtn.addEventListener('click', () => {
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    
    if (navLinks.style.display === 'flex') {
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '100%';
        navLinks.style.right = '0';
        navLinks.style.backgroundColor = 'white';
        navLinks.style.width = '200px';
        navLinks.style.padding = '20px';
        navLinks.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
        navLinks.style.borderRadius = '0 0 0 10px';
        
        // تنسيق عناصر القائمة
        const navItems = navLinks.querySelectorAll('li');
        navItems.forEach(item => {
            item.style.margin = '10px 0';
        });
    }
});

// إغلاق القائمة عند النقر خارجها
document.addEventListener('click', (e) => {
    if (!mobileMenuBtn.contains(e.target) && !navLinks.contains(e.target)) {
        if (window.innerWidth <= 768) {
            navLinks.style.display = 'none';
        }
    }
});

// إعادة عرض القائمة عند تغيير حجم النافذة
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'row';
        navLinks.style.position = 'static';
        navLinks.style.backgroundColor = 'transparent';
        navLinks.style.width = 'auto';
        navLinks.style.padding = '0';
        navLinks.style.boxShadow = 'none';
    } else {
        navLinks.style.display = 'none';
    }
});

// معالجة نموذج الاتصال
const contactForm = document.getElementById('messageForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // جمع بيانات النموذج
        const formData = {
            name: this.querySelector('input[type="text"]').value,
            email: this.querySelector('input[type="email"]').value,
            message: this.querySelector('textarea').value
        };
        
        // في التطبيق الحقيقي، هنا نرسل البيانات إلى الخادم
        // لكننا الآن نعرض رسالة تأكيد فقط
        alert(`شكراً ${formData.name} على رسالتك! سنتواصل معك قريباً على ${formData.email}`);
        
        // إعادة تعيين النموذج
        this.reset();
    });
}

// إضافة تأثير عند التمرير لإظهار العناصر
function checkScroll() {
    const elements = document.querySelectorAll('.product-card, .contact-item, .contact-form');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight - 100) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// تهيئة العناصر بإعدادات أولية
window.addEventListener('DOMContentLoaded', () => {
    const elements = document.querySelectorAll('.product-card, .contact-item, .contact-form');
    
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    // تفعيل التأثير بعد تحميل الصفحة
    setTimeout(checkScroll, 100);
});

// تفعيل تأثير التمرير
window.addEventListener('scroll', checkScroll);

// إضافة مؤشر سعر عائم للمنتجات
function addPriceHoverEffect() {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        const priceElement = card.querySelector('.product-price');
        
        card.addEventListener('mouseenter', () => {
            if (priceElement) {
                priceElement.style.transform = 'scale(1.1)';
                priceElement.style.transition = 'transform 0.3s';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            if (priceElement) {
                priceElement.style.transform = 'scale(1)';
            }
        });
    });
}

// تفعيل تأثيرات الأسعار عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', addPriceHoverEffect);