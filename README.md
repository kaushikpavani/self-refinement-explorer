# Self-Refinement Loop Explorer

An interactive, educational web application that teaches **recursive language models** through visualization of iterative self-refinement loops.

## What Is This?

Modern language models increasingly use **self-refinement** — a recursive process where the model:
1. Produces an initial output
2. Critiques its own output
3. Identifies weaknesses
4. Regenerates an improved version
5. Repeats until satisfactory

Examples of this in practice:
- **Reasoning models** (OpenAI o1): Use iterative chain-of-thought to solve complex problems
- **Self-critique patterns**: Models that ask "what's wrong with my answer?" and improve
- **Iterative refinement**: Progressive enhancement through feedback loops
- **Recursive prompting**: Decomposing problems and solving sub-problems recursively

This explorer visualizes that process step-by-step, letting you see how each refinement loop improves output quality.

## Features

✨ **Interactive Visualization**
- Watch outputs improve through iterative refinement
- Control refinement depth (1-5 iterations)
- Toggle feedback harshness (lenient vs strict)
- See quality metrics improve in real-time

📊 **Quality Metrics**
- Visual chart showing quality progression
- Numerical scores at each iteration
- Side-by-side comparison of all iterations

🎯 **Four Sample Problems**
1. **Fraud Transaction Assessment** — Evaluating transaction risk through multiple refinement passes
2. **Code Bug Analysis** — Diagnosing and refining bug analysis across iterations
3. **Data Quality Issue** — Progressive data quality assessment and mitigation strategy
4. **Constraint Optimization** — Iterative improvement of resource allocation solutions

💡 **Two Feedback Modes**
- **Lenient**: Constructive, incremental feedback
- **Strict**: Demanding, quality-focused feedback (see how output must adapt)

## How to Use

1. **Open `index.html`** in your browser (no build tools, no server needed)
2. **Select a problem** from the dropdown (e.g., "Fraud Transaction Assessment")
3. **Choose refinement depth** using the slider (how many iterations to show)
4. **Pick a feedback style** (Lenient or Strict)
5. **Click "Start Refinement"** to watch the animation play through all iterations
6. **Explore the results**: Check the quality chart and comparison carousel

### Try This First

👉 **Quick Experiment:**
- Start with **Fraud Transaction Assessment** on **Lenient** feedback
- Set depth to **3 iterations**
- Click "Start Refinement"
- Watch how the output becomes more sophisticated with each pass
- Then switch to **Strict** feedback and compare

Notice how strict feedback forces more rigor, better metrics, and deeper analysis. That's what recursive refinement does — it improves output through iterative self-critique.

## Technical Details

**Tech Stack:**
- Pure HTML/CSS/JavaScript (no build tools)
- D3.js for quality metrics visualization
- Dark theme with modern UI

**No API Calls:**
- All example refinement progressions are pre-computed and baked into `data.js`
- Runs entirely offline

**Mobile-Friendly:**
- Responsive design works on desktop, tablet, and phone
- Touch-friendly controls

## File Structure

```
self-refinement-explorer/
├── index.html          # Main UI and layout
├── style.css           # Dark theme styling
├── app.js              # Animation and interaction logic
├── data.js             # Pre-computed refinement progressions
├── README.md           # This file
└── .git/               # Local git repository
```

## The Science Behind Refinement

**Why iterative refinement works:**

1. **Better reasoning**: Models can critique themselves, identifying logical gaps
2. **Quality improvement**: Each pass addresses weaknesses from the previous iteration
3. **Contextual learning**: Feedback drives output toward more sophisticated analysis
4. **Adaptive depth**: More complex problems benefit from more iterations

Research suggests:
- LLMs with chain-of-thought reasoning solve ~20% more math problems correctly
- Self-refinement loops reduce hallucinations in knowledge-intensive tasks
- Iterative feedback alignment improves helpfulness and honesty

## Learning Outcomes

After exploring this tool, you should understand:

✓ What recursive language models are and why they're powerful
✓ How self-critique drives improvement in AI outputs
✓ The trade-off between refinement depth and computational cost
✓ How feedback quality shapes iterative improvement
✓ Practical applications in fraud detection, debugging, data analysis, and optimization

## Extending This

Want to add your own problem?

1. Open `data.js`
2. Add a new problem object to `refinementData`:

```javascript
"your-problem": {
    title: "Your Problem Title",
    description: "What problem does this demonstrate?",
    lenient: [
        { iteration: 1, output: "...", feedback: "...", quality: 30 },
        { iteration: 2, output: "...", feedback: "...", quality: 60 },
        // ... more iterations
    ],
    strict: [ /* similar structure */ ]
}
```

3. Reload the page and select your problem from the dropdown

## About Recursive Language Models

**Further Reading:**
- Paul Christiano et al., "Scaling AI with AI" — work on AI-assisted reasoning
- OpenAI's o1 technical report — chain-of-thought reasoning at scale
- Wei et al., "Chain-of-Thought Prompting Elicits Reasoning in Large Language Models"

## License

Public domain / MIT-ish — use freely, modify, extend.

---

**Built to demonstrate:** Recursive language models, iterative refinement, self-critique, and the power of feedback loops in AI.

**Use case:** Learn how modern reasoning systems work by playing with a concrete, visual example.
