document.addEventListener('DOMContentLoaded', () => {
    // --- DOM Elements ---
    const mainInput = document.getElementById('main-input');
    const extractButton = document.getElementById('extract-button');
    const fullOutput = document.getElementById('full-output');
    const emailOutput = document.getElementById('email-output');
    const passwordOutput = document.getElementById('password-output');
    const usernameOutput = document.getElementById('username-output');
    const providerOutput = document.getElementById('provider-output');
    const copyButtons = document.querySelectorAll('.copy-button');

    // --- Logic for Extraction ---
    const extractData = () => {
        const inputText = mainInput.value.trim();
        const outputs = [fullOutput, emailOutput, passwordOutput, usernameOutput, providerOutput];

        // Clear previous results
        outputs.forEach(output => output.value = '');

        if (!inputText) {
            return; // Do nothing if input is empty
        }

        const colonIndex = inputText.indexOf(':');
        
        // Basic validation: must contain a colon and something before/after it
        if (colonIndex <= 0 || colonIndex === inputText.length - 1) {
            outputs.forEach(output => output.value = 'Formato inválido');
            return;
        }

        const email = inputText.substring(0, colonIndex);
        const password = inputText.substring(colonIndex + 1);

        // Email validation: must contain '@' not at the start or end
        const atIndex = email.indexOf('@');
        if (atIndex <= 0 || atIndex === email.length - 1) {
            outputs.forEach(output => output.value = 'E-mail inválido');
            return;
        }

        const username = email.substring(0, atIndex);
        const provider = email.substring(atIndex);

        // --- Populate Outputs ---
        fullOutput.value = inputText;
        emailOutput.value = email;
        passwordOutput.value = password;
        usernameOutput.value = username;
        providerOutput.value = provider;
    };

    // --- Logic for Copying ---
    const copyToClipboard = (event) => {
        const button = event.target;
        const targetId = button.dataset.target;
        const targetInput = document.getElementById(targetId);

        if (!targetInput || !targetInput.value) {
            return; // Don't copy if there's nothing to copy
        }

        navigator.clipboard.writeText(targetInput.value).then(() => {
            const originalText = button.textContent;
            button.textContent = 'Copiado!';
            button.classList.add('copied');

            // Reset button after 2 seconds
            setTimeout(() => {
                button.textContent = originalText;
                button.classList.remove('copied');
            }, 2000);
        }).catch(err => {
            console.error('Falha ao copiar texto: ', err);
        });
    };

    // --- Event Listeners ---
    extractButton.addEventListener('click', extractData);

    // Allow pressing Enter to trigger extraction
    mainInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            extractData();
        }
    });

    copyButtons.forEach(button => {
        button.addEventListener('click', copyToClipboard);
    });
});