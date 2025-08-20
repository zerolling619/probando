// Funcionalidad para la página de Video Conferencia
document.addEventListener('DOMContentLoaded', function() {
    // Botón de colgar llamada
    const hangupBtn = document.querySelector('.hangup-button');
    if (hangupBtn) {
        hangupBtn.addEventListener('click', function() {
            if (confirm('¿Estás seguro de que quieres terminar la llamada?')) {
                alert('Llamada terminada');
            }
        });
    }

    // Botones de micrófono y cámara
    const micBtn = document.getElementById('micBtn');
    const videoBtn = document.getElementById('videoBtn');
    
    if (micBtn) {
        micBtn.addEventListener('click', function() {
            this.classList.toggle('active');
            const icon = this.querySelector('svg');
            if (this.classList.contains('active')) {
                icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" clip-rule="evenodd"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.586 15H16a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C22.923 3.663 24 4.109 24 5v14c0 .891-1.077 1.337-1.707.707L17.586 15z" clip-rule="evenodd"></path>';
            } else {
                icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"></path>';
            }
        });
    }

    if (videoBtn) {
        videoBtn.addEventListener('click', function() {
            this.classList.toggle('active');
            const icon = this.querySelector('svg');
            if (this.classList.contains('active')) {
                icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728L5.636 5.636m12.728 12.728L18.364 5.636M5.636 18.364l12.728-12.728"></path>';
            } else {
                icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path>';
            }
        });
    }

    // Simular participantes activos
    const userWindows = document.querySelectorAll('.user-window');
    const usersWindow = document.querySelector('.users-window');
    
    // Agregar estado inicial a la ventana principal
    if (usersWindow) {
        usersWindow.classList.add('loaded');
    }
    
    userWindows.forEach((window, index) => {
        // Agregar estado inicial
        window.classList.add('connected');
        
        // Simular actividad
        setTimeout(() => {
            window.style.opacity = '0.8';
            setTimeout(() => {
                window.style.opacity = '1';
            }, 1000);
        }, index * 2000);
    });

    // Agregar efecto de pulso a las ventanas de usuario
    setInterval(() => {
        userWindows.forEach((window, index) => {
            setTimeout(() => {
                window.classList.add('pulse-glow');
                setTimeout(() => {
                    window.classList.remove('pulse-glow');
                }, 2000);
            }, index * 1000);
        });
    }, 8000);

    // Simular cambios de estado de micrófono y cámara
    setInterval(() => {
        userWindows.forEach((window) => {
            const micIndicator = window.querySelector('.status-indicator.mic-on, .status-indicator.mic-off');
            const videoIndicator = window.querySelector('.status-indicator.video-on, .status-indicator.video-off');
            
            if (Math.random() > 0.7) {
                micIndicator.classList.toggle('mic-on');
                micIndicator.classList.toggle('mic-off');
                micIndicator.title = micIndicator.classList.contains('mic-on') ? 'Micrófono activo' : 'Micrófono desactivado';
            }
            
            if (Math.random() > 0.8) {
                videoIndicator.classList.toggle('video-on');
                videoIndicator.classList.toggle('video-off');
                videoIndicator.title = videoIndicator.classList.contains('video-on') ? 'Cámara activa' : 'Cámara desactivada';
            }
        });
    }, 5000);
});
