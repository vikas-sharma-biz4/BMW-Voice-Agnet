// Intersection Observer for Animations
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
document.querySelectorAll('.feature-card, .service-item, .stat-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Replace ElevenLabs branding with Biz4Group
function replaceWidgetBranding() {
    const widget = document.querySelector('elevenlabs-convai');
    if (!widget) {
        setTimeout(replaceWidgetBranding, 500);
        return;
    }

    // Try to access shadow DOM
    const shadowRoot = widget.shadowRoot;
    if (shadowRoot) {
        // Find and replace branding text
        const walker = document.createTreeWalker(
            shadowRoot,
            NodeFilter.SHOW_TEXT,
            null,
            false
        );

        let node;
        while (node = walker.nextNode()) {
            if (node.textContent) {
                // Replace ElevenLabs branding
                if (node.textContent.includes('ElevenLabs') || 
                    (node.textContent.includes('Powered by') && !node.textContent.includes('Biz4Group'))) {
                    node.textContent = node.textContent.replace(/ElevenLabs.*/gi, 'Biz4Group');
                    node.textContent = node.textContent.replace(/Powered by ElevenLabs.*/gi, 'Powered by Biz4Group');
                    node.textContent = node.textContent.replace(/Powered by.*ElevenLabs.*/gi, 'Powered by Biz4Group');
                }
                // Replace "Biz Group" with "Biz4Group" in logo/text
                if (node.textContent.includes('Biz Group') && !node.textContent.includes('Biz4Group')) {
                    node.textContent = node.textContent.replace(/Biz Group/gi, 'Biz4Group');
                }
            }
        }

        // Replace any links to elevenlabs.io with biz4group.com
        const allLinks = shadowRoot.querySelectorAll('a[href*="elevenlabs"]');
        allLinks.forEach(link => {
            if (link.href.includes('elevenlabs.io')) {
                link.href = 'https://www.biz4group.com/';
                link.target = '_blank';
                link.rel = 'noopener noreferrer';
            }
        });
        
        // Also try to find elements by common class names and replace with linked version
        const allElements = shadowRoot.querySelectorAll('*');
        allElements.forEach(el => {
            // Replace "Biz Group" with "Biz4Group" in logo/text
            if (el.textContent && el.textContent.includes('Biz Group') && !el.textContent.includes('Biz4Group')) {
                if (el.innerHTML !== undefined && el.innerHTML !== el.textContent) {
                    el.innerHTML = el.innerHTML.replace(/Biz Group/gi, 'Biz4Group');
                } else {
                    el.textContent = el.textContent.replace(/Biz Group/gi, 'Biz4Group');
                }
            }
            
            // Replace any links in innerHTML that point to elevenlabs
            if (el.innerHTML && el.innerHTML.includes('elevenlabs.io')) {
                el.innerHTML = el.innerHTML.replace(/href=["']https?:\/\/[^"']*elevenlabs[^"']*["']/gi, 'href="https://www.biz4group.com/"');
                el.innerHTML = el.innerHTML.replace(/href=["']https?:\/\/[^"']*elevenlabs[^"']*["']/gi, 'href="https://www.biz4group.com/"');
            }
            
            // Replace any links that contain "Agents" and point to elevenlabs
            if (el.tagName === 'A' && el.textContent.includes('Agents') && el.href.includes('elevenlabs')) {
                el.href = 'https://www.biz4group.com/';
                el.target = '_blank';
                el.rel = 'noopener noreferrer';
            }
            
            // Hide or replace ElevenLabs branding
            if (el.textContent && (el.textContent.includes('ElevenLabs') || 
                (el.textContent.includes('Powered by') && el.textContent.includes('ElevenLabs')))) {
                // Try to replace with HTML that includes a link
                if (el.innerHTML !== undefined && el.innerHTML !== el.textContent) {
                    el.innerHTML = el.innerHTML.replace(/ElevenLabs.*?Agents/gi, 'Biz4Group <a href="https://www.biz4group.com/" target="_blank" rel="noopener noreferrer" style="color: inherit; text-decoration: underline;">Agents</a>');
                    el.innerHTML = el.innerHTML.replace(/Powered by ElevenLabs.*?Agents/gi, 'Powered by Biz4Group <a href="https://www.biz4group.com/" target="_blank" rel="noopener noreferrer" style="color: inherit; text-decoration: underline;">Agents</a>');
                    // Also replace any existing links to elevenlabs in the innerHTML
                    el.innerHTML = el.innerHTML.replace(/href=["']https?:\/\/[^"']*elevenlabs[^"']*["']/gi, 'href="https://www.biz4group.com/"');
                } else if (el.textContent.includes('Agents')) {
                    // Replace text and wrap Agents in a link
                    const parent = el.parentElement;
                    if (parent && parent.innerHTML) {
                        parent.innerHTML = parent.innerHTML.replace(/ElevenLabs.*?Agents/gi, 'Biz4Group <a href="https://www.biz4group.com/" target="_blank" rel="noopener noreferrer" style="color: inherit; text-decoration: underline;">Agents</a>');
                        parent.innerHTML = parent.innerHTML.replace(/Powered by ElevenLabs.*?Agents/gi, 'Powered by Biz4Group <a href="https://www.biz4group.com/" target="_blank" rel="noopener noreferrer" style="color: inherit; text-decoration: underline;">Agents</a>');
                        // Replace any existing links to elevenlabs
                        parent.innerHTML = parent.innerHTML.replace(/href=["']https?:\/\/[^"']*elevenlabs[^"']*["']/gi, 'href="https://www.biz4group.com/"');
                    } else {
                        el.textContent = el.textContent.replace(/ElevenLabs.*/gi, 'Biz4Group');
                        el.textContent = el.textContent.replace(/Powered by ElevenLabs.*/gi, 'Powered by Biz4Group');
                    }
                } else {
                    el.textContent = el.textContent.replace(/ElevenLabs.*/gi, 'Biz4Group');
                    el.textContent = el.textContent.replace(/Powered by ElevenLabs.*/gi, 'Powered by Biz4Group');
                }
            }
            
            // Also check for "Agents" text that might be linked to elevenlabs
            if (el.textContent && el.textContent.includes('Agents')) {
                const parent = el.parentElement;
                if (parent && parent.tagName === 'A' && parent.href && parent.href.includes('elevenlabs')) {
                    parent.href = 'https://www.biz4group.com/';
                    parent.target = '_blank';
                    parent.rel = 'noopener noreferrer';
                }
            }
            
            // Hide elements that still contain "ElevenLabs" after replacement attempts
            if (el.textContent && el.textContent.includes('ElevenLabs') && !el.textContent.includes('Biz4Group')) {
                el.style.display = 'none';
            }
        });
    }

    // Check if widget already has Biz4Group branding (meaning replacement worked)
    let widgetHasBranding = false;
    if (shadowRoot) {
        const allText = shadowRoot.textContent || '';
        if (allText.includes('Powered by Biz4Group') || allText.includes('Biz4Group Agents')) {
            widgetHasBranding = true;
        }
    }
    
    // Only add custom branding if widget doesn't have it (replacement didn't work)
    const existingBranding = document.querySelector('.biz4group-branding');
    if (!widgetHasBranding && !existingBranding) {
        // Create custom branding with link to Biz4Group
        const customBranding = document.createElement('div');
        customBranding.className = 'biz4group-branding';
        customBranding.innerHTML = 'Powered by Biz4Group <a href="https://www.biz4group.com/" target="_blank" rel="noopener noreferrer">Agents</a>';
        customBranding.style.cssText = 'position: fixed; bottom: 10px; right: 20px; font-size: 11px; color: #999; font-family: Inter, sans-serif; z-index: 10000; pointer-events: auto; background: rgba(255, 255, 255, 0.9); padding: 4px 8px; border-radius: 4px; backdrop-filter: blur(5px);';
        customBranding.querySelector('a').style.cssText = 'color: #999; text-decoration: underline; cursor: pointer;';
        document.body.appendChild(customBranding);
    } else if (widgetHasBranding && existingBranding) {
        // Remove custom branding if widget already has it
        existingBranding.remove();
    }
}

// Use MutationObserver to watch for widget changes
function observeWidget() {
    const widget = document.querySelector('elevenlabs-convai');
    if (!widget) {
        setTimeout(observeWidget, 500);
        return;
    }

    // Initial replacement
    replaceWidgetBranding();

    // Watch for changes in the widget
    const observer = new MutationObserver(() => {
        replaceWidgetBranding();
    });

    observer.observe(widget, {
        childList: true,
        subtree: true,
        characterData: true
    });

    // Also observe shadow DOM if accessible
    if (widget.shadowRoot) {
        observer.observe(widget.shadowRoot, {
            childList: true,
            subtree: true,
            characterData: true
        });
    }
}

// Wait for widget to load
window.addEventListener('load', () => {
    setTimeout(observeWidget, 1000);
});

// Also try after delays in case widget loads later
setTimeout(observeWidget, 2000);
setTimeout(observeWidget, 3000);
setTimeout(observeWidget, 5000);
