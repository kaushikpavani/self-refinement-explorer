// Self-Refinement Loop Explorer - Main Application Logic

let state = {
    currentProblem: 'fraud',
    currentStrength: 'lenient',
    currentDepth: 3,
    currentIteration: 0,
    isPlaying: false,
    iterations: []
};

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    setupEventListeners();
    loadProblem('fraud');
});

// Set up event listeners
function setupEventListeners() {
    // Problem selector
    document.getElementById('problem-select').addEventListener('change', function(e) {
        state.currentProblem = e.target.value;
        state.currentIteration = 0;
        loadProblem(state.currentProblem);
    });

    // Depth slider
    document.getElementById('depth-slider').addEventListener('input', function(e) {
        state.currentDepth = parseInt(e.target.value);
        document.getElementById('depth-value').textContent = state.currentDepth;
    });

    // Feedback strength toggle
    document.querySelectorAll('.toggle-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.toggle-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            state.currentStrength = this.dataset.strength;
            state.currentIteration = 0;
            loadProblem(state.currentProblem);
        });
    });

    // Play button
    document.getElementById('play-button').addEventListener('click', playRefinement);

    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowRight') nextIteration();
        if (e.key === 'ArrowLeft') prevIteration();
    });
}

// Load problem and prepare iterations
function loadProblem(problemKey) {
    const problemData = refinementData[problemKey];
    if (!problemData) return;

    // Get iterations based on strength
    const allIterations = problemData[state.currentStrength];
    state.iterations = allIterations.slice(0, state.currentDepth);

    // Update display
    displayIteration(0);
    renderComparisonCarousel();
    renderQualityChart();

    // Reset play button
    document.getElementById('play-button').textContent = '▶ Start Refinement';
    state.isPlaying = false;
}

// Display a specific iteration
function displayIteration(iterationIndex) {
    if (iterationIndex >= state.iterations.length) return;

    const iteration = state.iterations[iterationIndex];
    state.currentIteration = iterationIndex;

    // Update iteration display
    document.getElementById('current-iteration').textContent = iteration.iteration;
    document.getElementById('current-quality').textContent = iteration.quality;
    document.getElementById('output-text').textContent = iteration.output;

    // Update feedback box
    const feedbackBox = document.getElementById('feedback-box');
    const feedbackText = document.getElementById('feedback-text');
    
    if (iterationIndex > 0) {
        feedbackText.textContent = iteration.feedback;
        feedbackBox.style.display = 'block';
    } else {
        feedbackBox.style.display = 'none';
    }

    // Trigger animation
    triggerAnimation();
}

// Play through all iterations
async function playRefinement() {
    if (state.isPlaying) return;

    state.isPlaying = true;
    document.getElementById('play-button').textContent = '⏸ Playing...';
    state.currentIteration = 0;

    for (let i = 0; i < state.iterations.length; i++) {
        displayIteration(i);
        await sleep(1500); // 1.5 second pause between iterations
    }

    state.isPlaying = false;
    document.getElementById('play-button').textContent = '▶ Start Refinement';
}

// Animation trigger
function triggerAnimation() {
    const outputText = document.getElementById('output-text');
    outputText.style.animation = 'none';
    
    // Trigger reflow to restart animation
    void outputText.offsetWidth;
    outputText.style.animation = 'slideIn 0.5s ease';
}

// Navigation
function nextIteration() {
    if (state.currentIteration < state.iterations.length - 1) {
        displayIteration(state.currentIteration + 1);
    }
}

function prevIteration() {
    if (state.currentIteration > 0) {
        displayIteration(state.currentIteration - 1);
    }
}

// Render comparison carousel
function renderComparisonCarousel() {
    const carousel = document.getElementById('iterations-carousel');
    carousel.innerHTML = '';

    state.iterations.forEach((iteration, idx) => {
        const card = document.createElement('div');
        card.className = 'iteration-card';
        if (idx === state.currentIteration) card.style.borderColor = 'var(--accent-blue)';

        card.innerHTML = `
            <div class="iteration-card-header">
                <h4>Iteration ${iteration.iteration}</h4>
                <div class="iteration-card-quality">${iteration.quality}%</div>
            </div>
            <div class="iteration-card-content">
                <p><strong>Output:</strong></p>
                <p>${escapeHtml(iteration.output)}</p>
                ${idx > 0 ? `<p style="margin-top: 10px;"><strong>Feedback:</strong></p><p style="font-style: italic; color: var(--accent-blue);">${escapeHtml(iteration.feedback)}</p>` : ''}
            </div>
        `;

        card.addEventListener('click', () => displayIteration(idx));
        carousel.appendChild(card);
    });
}

// Render quality chart
function renderQualityChart() {
    const chartDiv = d3.select('#quality-chart');
    chartDiv.selectAll('*').remove(); // Clear previous chart

    const data = state.iterations.map((iter, idx) => ({
        iteration: idx + 1,
        quality: iter.quality
    }));

    if (data.length === 0) return;

    const margin = { top: 20, right: 30, bottom: 30, left: 50 };
    const width = chartDiv.node().clientWidth - margin.left - margin.right;
    const height = 200 - margin.top - margin.bottom;

    const svg = chartDiv
        .attr('width', width + margin.left + margin.right)
        .attr('height', height + margin.top + margin.bottom)
        .append('g')
        .attr('transform', `translate(${margin.left},${margin.top})`);

    const xScale = d3.scaleLinear()
        .domain([1, Math.max(...data.map(d => d.iteration))])
        .range([0, width]);

    const yScale = d3.scaleLinear()
        .domain([0, 100])
        .range([height, 0]);

    // Grid lines
    svg.append('g')
        .attr('class', 'grid-lines')
        .call(d3.axisLeft(yScale)
            .tickSize(-width)
            .tickFormat(''));

    // X-axis
    svg.append('g')
        .attr('transform', `translate(0,${height})`)
        .call(d3.axisBottom(xScale).tickFormat(d => `Iter ${d}`));

    // Y-axis
    svg.append('g')
        .call(d3.axisLeft(yScale));

    // Line
    const line = d3.line()
        .x(d => xScale(d.iteration))
        .y(d => yScale(d.quality));

    svg.append('path')
        .datum(data)
        .attr('class', 'line')
        .attr('d', line);

    // Dots
    svg.selectAll('.dot')
        .data(data)
        .enter()
        .append('circle')
        .attr('class', 'dot')
        .attr('cx', d => xScale(d.iteration))
        .attr('cy', d => yScale(d.quality))
        .attr('r', 4);

    // Labels
    svg.selectAll('.label')
        .data(data)
        .enter()
        .append('text')
        .attr('class', 'axis-label')
        .attr('x', d => xScale(d.iteration))
        .attr('y', d => yScale(d.quality) - 10)
        .attr('text-anchor', 'middle')
        .text(d => `${d.quality}%`)
        .style('font-size', '0.8em');
}

// Utility: Sleep function
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Utility: Escape HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
