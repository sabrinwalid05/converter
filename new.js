// Get references to the input and output elements
const inputTextElement = document.getElementById('inputText');
const outputTextElement = document.getElementById('outputText');
const messageBoxElement = document.getElementById('message-box');

/**
 * Converts the text from the input to a specified case and displays it.
 * @param {string} caseType - The type of case to convert to ('lower', 'upper', or 'title').
 */
function convert(caseType) {
    const text = inputTextElement.value;
    let convertedText = '';

    switch (caseType) {
        case 'lower':
            convertedText = text.toLowerCase();
            break;
        case 'upper':
            convertedText = text.toUpperCase();
            break;
        case 'title':
            // Convert to lowercase first to handle mixed-case input
            convertedText = text.toLowerCase().split(' ').map(word => {
                // Capitalize the first letter of each word
                if (word.length > 0) {
                    return word.charAt(0).toUpperCase() + word.slice(1);
                }
                return '';
            }).join(' ');
            break;
        default:
            convertedText = text;
            break;
    }

    outputTextElement.innerText = convertedText;
}

/**
 * Clears the text from both the input and output areas.
 */
function clearText() {
    inputTextElement.value = '';
    outputTextElement.innerText = '';
}

/**
 * Copies the text from the output area to the clipboard.
 */
function copyText() {
    const textToCopy = outputTextElement.innerText;

    // Only attempt to copy if there is text in the output area
    if (textToCopy) {
        // Use a temporary textarea to perform the copy command
        const tempTextArea = document.createElement('textarea');
        tempTextArea.value = textToCopy;
        document.body.appendChild(tempTextArea);
        tempTextArea.select();
        
        // document.execCommand('copy') is used for broader compatibility
        try {
            document.execCommand('copy');
            showMessageBox();
        } catch (err) {
            console.error('Failed to copy text: ', err);
        } finally {
            document.body.removeChild(tempTextArea);
        }
    }
}

/**
 * Displays a temporary success message box.
 */
function showMessageBox() {
    messageBoxElement.classList.add('show');

    setTimeout(() => {
        messageBoxElement.classList.remove('show');
    }, 2000); // Hide the message after 2 seconds
}
