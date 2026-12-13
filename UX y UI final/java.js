 const form = document.getElementById('form');
        const nameInput = form.elements.nombre;
        const emailInput = form.elements.correo;
        const phoneInput = form.elements.telefono;
        const errorElement = document.getElementById('error');

        form.addEventListener('submit', (event) => {
            const messages = [];

            if (nameInput.value.trim() === '') {
                messages.push('Nombre y apellido es requerido');
            }

            if (emailInput.value.trim() === '') {
                messages.push('Correo electrónico es requerido');
            }

            const digits = phoneInput.value.replace(/\D/g, '');
            if (digits.length !== 10) {
                messages.push('Numero no es valido');
            }

            if (messages.length > 0) {
                event.preventDefault();
                errorElement.innerText = messages.join(', ');
            } else {
                errorElement.innerText = '';
            }
        });