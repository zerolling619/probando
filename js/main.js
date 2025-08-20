// Archivo: js/main.js
// Descripción: Script principal para la interactividad del sitio Skillsoft Clone.
// Modulariza aquí cualquier funcionalidad JS adicional para futuras páginas.

// Smooth scrolling para enlaces internos (anclas)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Cierra la barra de alerta superior al hacer clic en la X
document.querySelector('.float-right').addEventListener('click', function() {
    this.parentElement.style.display = 'none';
});

// Efecto de sombra en el header al hacer scroll
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.classList.add('shadow-lg');
    } else {
        header.classList.remove('shadow-lg');
    }
});

// Carrusel de imágenes
class ImageSlider {
    constructor() {
        this.container = document.getElementById('slider-container');
        this.indicators = document.querySelectorAll('.indicator');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.currentIndex = 0;
        this.totalImages = 3;
        this.autoPlayInterval = null;
        
        this.init();
        this.setupInfiniteSlider();
    }
    
    // Inicializa el slider y configura los eventos
    init() {
        // Event listeners para los botones
        this.prevBtn.addEventListener('click', () => this.prevSlide());
        this.nextBtn.addEventListener('click', () => this.nextSlide());
        
        // Event listeners para los indicadores
        this.indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => this.goToSlide(index));
        });
        
        // Iniciar autoplay
        this.startAutoPlay();
        
        // Pausar autoplay al hacer hover
        this.container.addEventListener('mouseenter', () => this.stopAutoPlay());
        this.container.addEventListener('mouseleave', () => this.startAutoPlay());
    }
    
    // Configura el slider para que sea infinito
    setupInfiniteSlider() {
        // Clonar la primera imagen y agregarla al final para crear el efecto infinito
        const firstImage = this.container.querySelector('li:first-child').cloneNode(true);
        this.container.appendChild(firstImage);
        
        // Ajustar el ancho del contenedor para incluir la imagen clonada
        this.container.style.width = '400%'; // 4 imágenes ahora
    }
    
    // Método para ir a un slide específico
    goToSlide(index) {
        this.currentIndex = index;
        this.updateSlider();
        this.updateIndicators();
    }
    
    // Método para avanzar al siguiente slide
    nextSlide() {
        this.currentIndex = this.currentIndex + 1;
        this.updateSlider();
        this.updateIndicators();
    }
    
    // Método para retroceder al slide anterior
    prevSlide() {
        if (this.currentIndex === 0) {
            // Si estamos en la primera imagen, saltamos a la última real
            this.currentIndex = this.totalImages - 1;
        } else {
            this.currentIndex = this.currentIndex - 1;
        }
        this.updateSlider();
        this.updateIndicators();
    }
    
    // Actualiza el slider moviendo el contenedor
    updateSlider() {
        const marginLeft = -(this.currentIndex * 100);
        this.container.style.marginLeft = marginLeft + '%';
        
        // Si llegamos a la imagen clonada (índice 3), después de la transición
        // saltamos instantáneamente al inicio
        if (this.currentIndex === this.totalImages) {
            setTimeout(() => {
                this.container.style.transition = 'none';
                this.container.style.marginLeft = '0%';
                this.currentIndex = 0;
                setTimeout(() => {
                    this.container.style.transition = 'margin-left 0.5s ease-in-out';
                }, 10);
            }, 500);
        }
    }
    
    // Actualiza los indicadores visuales
    updateIndicators() {
        this.indicators.forEach((indicator, index) => {
            if (index === this.currentIndex) {
                indicator.classList.add('active');
            } else {
                indicator.classList.remove('active');
            }
        });
    }
    
    startAutoPlay() {
        this.autoPlayInterval = setInterval(() => {
            this.nextSlide();
        }, 4000); // Cambia cada 4 segundos
    }
    
    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }
}

// Inicializar el carrusel cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    new ImageSlider();
}); 