/**
 * Common JavaScript functions  
 */


// Global toaster message function
function showMessage(type, message, duration = 5000) {
    let alertClass;
    let iconClass;

    switch(type) {
        case 'success':
            alertClass = 'alert-success';
            iconClass = 'fas fa-check-circle';
            break;
        case 'error':
            alertClass = 'alert-danger';
            iconClass = 'fas fa-exclamation-circle';
            break;
        case 'warning':
            alertClass = 'alert-warning';
            iconClass = 'fas fa-exclamation-triangle';
            break;
        case 'info':
            alertClass = 'alert-info';
            iconClass = 'fas fa-info-circle';
            break;
        case 'primary':
            alertClass = 'alert-primary';
            iconClass = 'fas fa-info-circle';
            break;
        default:
            alertClass = 'alert-primary';
            iconClass = 'fas fa-info-circle';
    }

    // Create message container if it doesn't exist
    let messageContainer = document.getElementById('messageContainer');
    if (!messageContainer) {
        messageContainer = document.createElement('div');
        messageContainer.id = 'messageContainer';
        // Remove inline styles to let CSS handle positioning
        document.body.appendChild(messageContainer);
    }

    const $alert = $(`
        <div class="alert ${alertClass} alert-dismissible fade show" role="alert">
            <i class="${iconClass} me-2"></i>${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
    `);

    messageContainer.appendChild($alert[0]);

    // Animate in
    $alert.hide().fadeIn(300);

    // Auto-remove after specified duration
    setTimeout(function() {
        $alert.fadeOut(300, function() {
            $(this).remove();
        });
    }, duration);

    return $alert;
}

// Success message shortcut
function showSuccess(message, duration = 5000) {
    return showMessage('success', message, duration);
}

// Error message shortcut
function showError(message, duration = 5000) {
    return showMessage('error', message, duration);
}

// Warning message shortcut
function showWarning(message, duration = 5000) {
    return showMessage('warning', message, duration);
}

// Info message shortcut
function showInfo(message, duration = 5000) {
    return showMessage('info', message, duration);
}

// Clear all messages
function clearAllMessages() {
    const messageContainer = document.getElementById('messageContainer');
    if (messageContainer) {
        messageContainer.innerHTML = '';
    }
}

// Show loading message
function showLoading(message = 'Loading...') {
    return showMessage('info', `<div class="d-flex align-items-center"><div class="spinner-border spinner-border-sm me-2" role="status"></div>${message}</div>`, 0);
}

// Hide loading message
function hideLoading() {
    const loadingAlerts = document.querySelectorAll('.alert-info .spinner-border');
    loadingAlerts.forEach(alert => {
        const alertElement = alert.closest('.alert');
        if (alertElement) {
            $(alertElement).fadeOut(300, function() {
                $(this).remove();
            });
        }
    });
}

// Copy text to clipboard
function copyToClipboard(text, successMessage = 'Copied to clipboard!') {
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function() {
            showSuccess(successMessage);
        }).catch(function() {
            // Fallback for older browsers
            fallbackCopyToClipboard(text, successMessage);
        });
    } else {
        // Fallback for older browsers
        fallbackCopyToClipboard(text, successMessage);
    }
}

// Fallback copy function for older browsers
function fallbackCopyToClipboard(text, successMessage) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();

    try {
        document.execCommand('copy');
        showSuccess(successMessage);
    } catch (err) {
        showError('Failed to copy to clipboard');
    }

    document.body.removeChild(textArea);
}

// Utility function to check if element exists
function elementExists(selector) {
    return document.querySelector(selector) !== null;
}

// Utility function to get element
function getElement(selector) {
    return document.querySelector(selector);
}

// Utility function to get elements
function getElements(selector) {
    return document.querySelectorAll(selector);
}

// Export functions for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        showMessage,
        showSuccess,
        showError,
        showWarning,
        showInfo,
        clearAllMessages,
        showLoading,
        hideLoading,
        copyToClipboard,
        elementExists,
        getElement,
        getElements
    };
}
