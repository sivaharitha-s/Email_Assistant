console.log("Email Writer Extension - Content Script Loaded");

// 🔹 Create AI Button
function createAIButton() {
    const button = document.createElement('div');
    button.className = 'T-I J-J5-Ji ao0 v7 T-I-atl L3';
    button.style.marginRight = '8px';
    button.innerHTML = 'AI Reply';
    button.setAttribute('role', 'button');
    button.setAttribute('data-tooltip', 'Generate AI Reply');
    return button;
}

// 🔹 Find Gmail toolbar
function findComposeToolbar() {
    const selectors = ['.btC', '.aDh', '[role="toolbar"]', '.gU.Up'];

    for (const selector of selectors) {
        const toolbar = document.querySelector(selector);
        if (toolbar) {
            return toolbar;
        }
    }
    return null; // ✅ moved outside loop
}

// 🔹 Get email content
function getEmailContent() {
    const selectors = ['.h7', '.a3s.aiL', '.gmail_quote', '[role="presentation"]'];

    for (const selector of selectors) {
        const content = document.querySelector(selector);
        if (content) {
            return content.innerText.trim();
        }
    }
    return ''; // ✅ moved outside loop
}

// 🔹 Inject Button
function injectButton() {

    const existingButton = document.querySelector('.ai-reply-button'); // ✅ fixed name
    if (existingButton) existingButton.remove();

    const toolbar = findComposeToolbar();

    if (!toolbar) { // ✅ corrected condition
        console.log("Toolbar not found");
        return;
    }

    console.log("Toolbar found → injecting AI button");

    const button = createAIButton();
    button.classList.add('ai-reply-button');

    button.addEventListener('click', async () => {
        try {
            button.innerHTML = 'Generating...';
            button.disabled = true;

            //const emailContent = getEmailContent();
            const emailContent = "Write a professional email reply without including original message";

            const response = await fetch('http://127.0.0.1:8080/api/email/generate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    emailContent: emailContent,
                    tone: "professional"
                })
            });

            if (!response.ok) {
                throw new Error("API Request Failed");
            }

            const generatedReply = await response.text(); // ✅ fixed variable name

            const composeBox = document.querySelector('[role="textbox"][g_editable="true"]');

            if (composeBox) {
                composeBox.focus();
                document.execCommand('insertText', false, generatedReply);
            } else {
                console.error('Compose box not found');
            }

        } catch (error) {
            console.error(error);
            alert("Failed to generate");
        } finally {
            button.innerHTML = 'AI Reply'; // ✅ fixed text
            button.disabled = false;
        }
    });

    toolbar.insertBefore(button, toolbar.firstChild); // ✅ fixed typo
}

// 🔹 Observe Gmail dynamic DOM
const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
        const addedNodes = Array.from(mutation.addedNodes);

        const hasComposeElements = addedNodes.some(node =>
            node.nodeType === Node.ELEMENT_NODE &&
            (node.matches('.aDh,.btC,[role="dialog"]') ||
             node.querySelector('.aDh,.btC,[role="dialog"]'))
        );

        if (hasComposeElements) { // ✅ fixed syntax
            console.log("Compose Window Detected");
            setTimeout(injectButton, 500);
        }
    }
});

// 🔹 Start observing
observer.observe(document.body, {
    childList: true,
    subtree: true
});

//http://127.0.0.1:5000/api/email/generate