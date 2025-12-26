// Lightweight accessible tab switcher for explain.html

(function() {
    function qs(selector, root=document) { return root.querySelector(selector); }
    function qsa(selector, root=document) { return Array.from(root.querySelectorAll(selector)); }

    document.addEventListener('DOMContentLoaded', function() {
        const tabsRoot = qs('.tabs');
        if (!tabsRoot) return;

        const tabs = qsa('.tab', tabsRoot);
        const panels = qsa('.tab-panel');

        function activateTab(tabEl, setFocus=false) {
            tabs.forEach(t => {
                const is = (t === tabEl);
                t.classList.toggle('active', is);
                t.setAttribute('aria-selected', is ? 'true' : 'false');
                if (is && setFocus) t.focus();
            });

            const name = tabEl.textContent.trim();
            panels.forEach(p => {
                const match = p.getAttribute('data-tab') === name;
                p.style.display = match ? '' : 'none';
                p.setAttribute('aria-hidden', match ? 'false' : 'true');
            });
        }

        // Initialize: ensure panels reflect active tab

        const initial = tabs.find(t => t.classList.contains('active')) || tabs[0];
        if (initial) activateTab(initial, false);

        // Click handling

        tabs.forEach((tab, idx) => {
            tab.addEventListener('click', (e) => {
                e.preventDefault();
                activateTab(tab, false);
            });

            // Keyboard handling
            
            tab.addEventListener('keydown', (e) => {
                const key = e.key;
                let newIdx = null;
                if (key === 'ArrowRight') newIdx = (idx + 1) % tabs.length;
                if (key === 'ArrowLeft') newIdx = (idx - 1 + tabs.length) % tabs.length;
                if (key === 'Home') newIdx = 0;
                if (key === 'End') newIdx = tabs.length - 1;
                if (newIdx !== null) {
                    e.preventDefault();
                    activateTab(tabs[newIdx], true);
                }
            });
        });
    });
})();
