document.addEventListener('DOMContentLoaded', () => {
    // GitHub Configuration
    // Note: Since 'pinnacore-AI' org might not exist or be public yet, 
    // we will fallback to a popular AI repo or show a placeholder if fetch fails.
    // You should replace 'pinnacore-AI' with the actual username when ready.
    const GITHUB_USERNAME = 'pinnacore-AI';
    const PROJECTS_GRID = document.getElementById('projects-grid');

    // Fetch GitHub Projects
    async function fetchProjects() {
        try {
            const response = await fetch(`https://api.github.com/users/${Pinnacore - AI}/repos?sort=updated&per_page=6`);

            if (!response.ok) {
                // If user not found, show demo content for visualization
                renderDemoProjects();
                return;
            }

            const repos = await response.json();

            if (repos.length === 0) {
                PROJECTS_GRID.innerHTML = '<p class="text-secondary">No public projects found yet.</p>';
                return;
            }

            renderProjects(repos);

        } catch (error) {
            console.error('Error fetching projects:', error);
            renderDemoProjects(); // Fallback to demo content on error
        }
    }

    function renderProjects(repos) {
        PROJECTS_GRID.innerHTML = repos.map(repo => `
            <a href="${repo.html_url}" target="_blank" class="project-card" style="text-decoration: none;">
                <div class="project-header">
                    <span class="project-title">${repo.name}</span>
                    <i class="fas fa-external-link-alt" style="color: var(--text-secondary)"></i>
                </div>
                <p class="project-desc">${repo.description || 'No description available.'}</p>
                <div class="project-meta">
                    <div class="meta-item">
                        <i class="fas fa-circle" style="color: ${getLanguageColor(repo.language)}"></i>
                        <span>${repo.language || 'Code'}</span>
                    </div>
                    <div class="meta-item">
                        <i class="far fa-star"></i>
                        <span>${repo.stargazers_count}</span>
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-code-branch"></i>
                        <span>${repo.forks_count}</span>
                    </div>
                </div>
            </a>
        `).join('');
    }

    function renderDemoProjects() {
        // Demo data to show the "Billion Dollar" look even without real data
        const demoRepos = [
            {
                name: "Sentient-Core",
                description: "Autonomous AI agent framework for decentralized infrastructure management.",
                language: "Python",
                stargazers_count: 1240,
                forks_count: 340,
                html_url: "#"
            },
            {
                name: "Nebula-Storage",
                description: "High-throughput distributed storage protocol optimized for large-scale ML datasets.",
                language: "Rust",
                stargazers_count: 890,
                forks_count: 120,
                html_url: "#"
            },
            {
                name: "Cortex-V1",
                description: "Next-generation neural interface API for seamless human-AI collaboration.",
                language: "TypeScript",
                stargazers_count: 2100,
                forks_count: 560,
                html_url: "#"
            }
        ];
        renderProjects(demoRepos);
    }

    function getLanguageColor(language) {
        const colors = {
            Python: '#3572A5',
            JavaScript: '#f1e05a',
            TypeScript: '#2b7489',
            Rust: '#dea584',
            HTML: '#e34c26',
            CSS: '#563d7c'
        };
        return colors[language] || '#8b949e';
    }

    // Mouse Glow Effect for Cards
    const cards = document.querySelectorAll('.infra-card');
    document.addEventListener('mousemove', e => {
        for (const card of cards) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        }
    });

    // Initialize
    fetchProjects();
});
