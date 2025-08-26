// AI Prompt Generator Pro - 10X Better Prompts with Context Intelligence

class AdvancedPromptGenerator {
    constructor() {
        this.currentStep = 1;
        this.totalSteps = 3;
        this.userResponses = {
            topic: '',
            audience: '',
            goal: '',
            context: '',
            format: '',
            constraints: ''
        };
        
        // Context questions data from provided JSON
        this.contextQuestions = [
            {
                id: "audience",
                title: "Target Audience & Role",
                question: "Who is your target audience or what role should the AI assume?",
                placeholder: "e.g., Marketing managers, High school students, Software developers",
                examples: ["Marketing managers", "High school students", "Software developers", "Business executives", "Small business owners", "Content creators", "Healthcare professionals", "Students", "Entrepreneurs", "Technical professionals"],
                why: "Role prompting constrains the AI's knowledge domain and communication style for better relevance",
                icon: "👤"
            },
            {
                id: "goal",
                title: "Specific Goal & Task", 
                question: "What specific outcome or deliverable are you looking for?",
                placeholder: "e.g., Step-by-step action plan, Creative brainstorming ideas",
                examples: ["Step-by-step action plan", "Creative brainstorming ideas", "Technical analysis", "Persuasive content", "Problem-solving strategies", "Educational content", "Research summary", "Implementation guide", "Comparison analysis", "Strategic recommendations"],
                why: "Clear task definition prevents generic responses and ensures actionable outputs",
                icon: "🎯"
            },
            {
                id: "context", 
                title: "Context & Background",
                question: "What relevant context or background information should the AI know?",
                placeholder: "e.g., Limited budget, Beginner level, B2B company, Urgent timeline",
                examples: ["Limited budget", "Beginner level", "B2B company", "Urgent timeline", "Previous attempts failed", "Remote team", "Startup environment", "Regulatory constraints", "International audience", "Seasonal business"],
                why: "Context dramatically improves accuracy and relevance by grounding responses in reality",
                icon: "🏢"
            },
            {
                id: "format",
                title: "Format & Structure", 
                question: "How should the response be formatted or structured?",
                placeholder: "e.g., Bullet points, Numbered steps, Detailed paragraphs",
                examples: ["Bullet points", "Numbered steps", "Detailed paragraphs", "Table format", "Q&A style", "Checklist", "Timeline", "Flowchart description", "Comparison chart", "Executive summary"],
                why: "Format specification ensures usable outputs that match your workflow needs",
                icon: "📋"
            },
            {
                id: "constraints",
                title: "Constraints & Requirements",
                question: "Are there any specific constraints, requirements, or things to avoid?", 
                placeholder: "e.g., Under 500 words, Include examples, Avoid technical jargon",
                examples: ["Under 500 words", "Include examples", "Avoid technical jargon", "Focus on cost-effective solutions", "No theoretical concepts", "Must be actionable", "Include metrics", "Beginner-friendly language", "Industry-specific terms", "Time-sensitive approach"],
                why: "Constraints prevent off-target responses and ensure practical applicability",
                icon: "⚖️"
            }
        ];

        // Prompt frameworks from provided JSON
        this.promptFrameworks = [
            {
                name: "Role-Task-Context-Expectation (RTCE)",
                description: "Professional role-based prompt with specific context and clear expectations",
                icon: "👤"
            },
            {
                name: "Chain-of-Thought with Examples", 
                description: "Step-by-step reasoning with concrete examples for clarity",
                icon: "🔗"
            },
            {
                name: "Few-Shot Learning",
                description: "Pattern-based prompt with examples to guide AI behavior", 
                icon: "📚"
            },
            {
                name: "Self-Reflection & Iteration",
                description: "Prompt that asks AI to review and improve its own responses",
                icon: "🔄"
            }
        ];

        this.expertRoles = [
            "strategic consultant", "learning specialist", "business mentor", "productivity expert",
            "financial advisor", "marketing strategist", "career coach", "skills development expert", 
            "innovation consultant", "research analyst", "performance coach", "digital transformation expert"
        ];

        // Initialize after DOM is ready
        this.init();
    }

    init() {
        console.log('Initializing Advanced Prompt Generator...');
        
        // Wait a bit for DOM to be fully ready
        setTimeout(() => {
            this.bindEvents();
            this.renderContextQuestions();
            this.updateProgress();
            console.log('Initialization complete');
        }, 100);
    }

    bindEvents() {
        console.log('Binding events...');
        
        // Topic input and continue button
        const topicInput = document.getElementById('topicInput');
        const continueBtn = document.getElementById('continueBtn');
        
        if (!topicInput || !continueBtn) {
            console.error('Required elements not found');
            return;
        }

        // Topic input event
        topicInput.addEventListener('input', (e) => {
            console.log('Topic input changed:', e.target.value);
            this.userResponses.topic = e.target.value.trim();
            continueBtn.disabled = !this.userResponses.topic;
            
            if (this.userResponses.topic) {
                continueBtn.classList.remove('disabled');
            } else {
                continueBtn.classList.add('disabled');
            }
        });

        // Continue button
        continueBtn.addEventListener('click', (e) => {
            e.preventDefault();
            console.log('Continue button clicked');
            if (this.userResponses.topic) {
                this.nextStep();
            }
        });

        // Example buttons
        const exampleBtns = document.querySelectorAll('.example-btn');
        exampleBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const example = btn.dataset.example;
                console.log('Example selected:', example);
                topicInput.value = example;
                this.userResponses.topic = example;
                continueBtn.disabled = false;
                continueBtn.classList.remove('disabled');
            });
        });

        // Navigation buttons
        const backBtn = document.getElementById('backBtn');
        const generatePromptsBtn = document.getElementById('generatePromptsBtn');
        const modifyBtn = document.getElementById('modifyBtn');
        const regenerateBtn = document.getElementById('regenerateBtn');
        const startOverBtn = document.getElementById('startOverBtn');

        if (backBtn) {
            backBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.previousStep();
            });
        }

        if (generatePromptsBtn) {
            generatePromptsBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.generateAdvancedPrompts();
            });
        }

        if (modifyBtn) {
            modifyBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.goToStep(2);
            });
        }

        if (regenerateBtn) {
            regenerateBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.generateAdvancedPrompts();
            });
        }

        if (startOverBtn) {
            startOverBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.resetWizard();
            });
        }

        console.log('Events bound successfully');
    }

    renderContextQuestions() {
        const contextForm = document.getElementById('contextForm');
        if (!contextForm) {
            console.error('Context form not found');
            return;
        }

        console.log('Rendering context questions...');
        
        this.contextQuestions.forEach((question, index) => {
            const questionCard = document.createElement('div');
            questionCard.className = 'question-card';
            questionCard.innerHTML = `
                <div class="question-header">
                    <div class="question-icon">${question.icon}</div>
                    <div class="question-content">
                        <h3 class="question-title">${question.title}</h3>
                        <p class="question-text">${question.question}</p>
                        <div class="question-why">💡 ${question.why}</div>
                        
                        <textarea 
                            class="question-input" 
                            id="${question.id}Input"
                            placeholder="${question.placeholder}"
                            data-question-id="${question.id}"
                        ></textarea>
                        
                        <div class="suggestion-tags">
                            ${question.examples.map(example => 
                                `<button type="button" class="suggestion-tag" data-value="${example}" data-question="${question.id}">${example}</button>`
                            ).join('')}
                        </div>
                    </div>
                </div>
            `;

            contextForm.appendChild(questionCard);

            // Add event listeners for this question
            const textarea = questionCard.querySelector('.question-input');
            const suggestionTags = questionCard.querySelectorAll('.suggestion-tag');

            textarea.addEventListener('input', (e) => {
                this.userResponses[question.id] = e.target.value.trim();
                this.validateContextForm();
            });

            suggestionTags.forEach(tag => {
                tag.addEventListener('click', (e) => {
                    e.preventDefault();
                    const currentValue = textarea.value.trim();
                    const newValue = tag.dataset.value;
                    
                    if (currentValue) {
                        textarea.value = currentValue + ', ' + newValue;
                    } else {
                        textarea.value = newValue;
                    }
                    
                    this.userResponses[question.id] = textarea.value.trim();
                    this.validateContextForm();
                });
            });
        });

        console.log('Context questions rendered');
    }

    validateContextForm() {
        const requiredFields = ['audience', 'goal', 'context'];
        const isValid = requiredFields.every(field => this.userResponses[field] && this.userResponses[field].length > 0);
        
        const generateBtn = document.getElementById('generatePromptsBtn');
        if (generateBtn) {
            generateBtn.disabled = !isValid;
            if (isValid) {
                generateBtn.classList.remove('disabled');
            } else {
                generateBtn.classList.add('disabled');
            }
        }

        // Visual feedback for required fields
        requiredFields.forEach(field => {
            const input = document.getElementById(field + 'Input');
            if (input) {
                if (this.userResponses[field] && this.userResponses[field].length > 0) {
                    input.classList.remove('error');
                    input.classList.add('valid');
                } else {
                    input.classList.remove('valid');
                }
            }
        });

        console.log('Form validation:', { isValid, responses: this.userResponses });
    }

    nextStep() {
        console.log('Moving to next step from:', this.currentStep);
        if (this.currentStep < this.totalSteps) {
            this.currentStep++;
            this.showStep(this.currentStep);
            this.updateProgress();
        }
    }

    previousStep() {
        console.log('Moving to previous step from:', this.currentStep);
        if (this.currentStep > 1) {
            this.currentStep--;
            this.showStep(this.currentStep);
            this.updateProgress();
        }
    }

    goToStep(step) {
        console.log('Going to step:', step);
        this.currentStep = step;
        this.showStep(this.currentStep);
        this.updateProgress();
    }

    showStep(step) {
        console.log('Showing step:', step);
        
        // Hide all steps
        const allSteps = document.querySelectorAll('.wizard-step');
        allSteps.forEach(stepEl => {
            stepEl.classList.remove('active');
        });

        // Show current step
        const currentStepEl = document.getElementById(`step${step}`);
        if (currentStepEl) {
            currentStepEl.classList.add('active');
            console.log('Step', step, 'is now active');
        } else {
            console.error('Step element not found:', `step${step}`);
        }
    }

    updateProgress() {
        const progressFill = document.getElementById('progressFill');
        const progressSteps = document.querySelectorAll('.progress-step');
        
        // Update progress bar
        const progressPercentage = ((this.currentStep - 1) / (this.totalSteps - 1)) * 100;
        if (progressFill) {
            progressFill.style.width = `${progressPercentage}%`;
        }

        // Update step indicators
        progressSteps.forEach((step, index) => {
            const stepNumber = index + 1;
            step.classList.remove('active', 'completed');
            
            if (stepNumber < this.currentStep) {
                step.classList.add('completed');
            } else if (stepNumber === this.currentStep) {
                step.classList.add('active');
            }
        });

        console.log('Progress updated:', { currentStep: this.currentStep, progressPercentage });
    }

    async generateAdvancedPrompts() {
        console.log('Generating advanced prompts...');
        const generateBtn = document.getElementById('generatePromptsBtn');
        this.setLoading(generateBtn, true);

        try {
            // Simulate processing time
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            const prompts = this.createAdvancedPrompts();
            this.displayPrompts(prompts);
            this.nextStep();
        } catch (error) {
            console.error('Error generating prompts:', error);
            this.showToast('Failed to generate prompts. Please try again.');
        } finally {
            this.setLoading(generateBtn, false);
        }
    }

    createAdvancedPrompts() {
        const { topic, audience, goal, context, format, constraints } = this.userResponses;
        
        console.log('Creating prompts with responses:', this.userResponses);
        
        return [
            {
                framework: this.promptFrameworks[0],
                content: this.generateRTCEPrompt(topic, audience, goal, context, format, constraints)
            },
            {
                framework: this.promptFrameworks[1],
                content: this.generateChainOfThoughtPrompt(topic, audience, goal, context, format, constraints)
            },
            {
                framework: this.promptFrameworks[2],
                content: this.generateFewShotPrompt(topic, audience, goal, context, format, constraints)
            },
            {
                framework: this.promptFrameworks[3],
                content: this.generateSelfReflectionPrompt(topic, audience, goal, context, format, constraints)
            }
        ];
    }

    generateRTCEPrompt(topic, audience, goal, context, format, constraints) {
        const expertRole = this.expertRoles[Math.floor(Math.random() * this.expertRoles.length)];
        
        let prompt = `Act as an expert ${expertRole} with 15+ years of experience in your field. `;
        
        if (audience) {
            prompt += `Your target audience is: ${audience}. `;
        }
        
        prompt += `Your task is to help with "${topic}". `;
        
        if (goal) {
            prompt += `The specific outcome needed is: ${goal}. `;
        }
        
        if (context) {
            prompt += `Important context to consider: ${context}. `;
        }
        
        if (format) {
            prompt += `Structure your response as: ${format}. `;
        }
        
        if (constraints) {
            prompt += `Please adhere to these constraints: ${constraints}. `;
        }
        
        prompt += `Provide actionable, specific, and professional advice that directly addresses the request. Include concrete examples where relevant and ensure your response is immediately applicable.`;
        
        return prompt;
    }

    generateChainOfThoughtPrompt(topic, audience, goal, context, format, constraints) {
        let prompt = `I need help with "${topic}" and want you to think through this systematically. `;
        
        if (audience) {
            prompt += `My target audience is ${audience}. `;
        }
        
        if (goal) {
            prompt += `I'm looking for ${goal}. `;
        }
        
        prompt += `Please follow this step-by-step approach:

Step 1: Analyze the current situation and identify the key challenges or opportunities related to "${topic}"`;
        
        if (context) {
            prompt += ` (consider this context: ${context})`;
        }
        
        prompt += `.

Step 2: Break down the problem into 3-5 core components that need to be addressed.

Step 3: For each component, provide specific strategies or solutions with clear reasoning.

Step 4: Prioritize these solutions based on impact and feasibility`;
        
        if (constraints) {
            prompt += ` (keeping in mind: ${constraints})`;
        }
        
        prompt += `.

Step 5: Create a practical implementation plan with timeline and resources needed.

Step 6: Anticipate potential obstacles and provide contingency plans.`;
        
        if (format) {
            prompt += ` Present your final recommendations in ${format}.`;
        }
        
        return prompt;
    }

    generateFewShotPrompt(topic, audience, goal, context, format, constraints) {
        let prompt = `I'll provide you with the pattern I'm looking for, then you'll apply it to my specific situation.

Pattern Example 1: Someone wanted to "learn data analysis" 
- Target: Working professionals
- Goal: Career advancement
- Context: No coding background, 2 hours/week
- Solution: Started with Excel → SQL basics → Tableau → Portfolio projects → New role in 8 months

Pattern Example 2: Someone wanted to "increase online sales"
- Target: Small business owners
- Goal: Double revenue
- Context: Limited marketing budget, local business
- Solution: Google My Business optimization → Customer reviews strategy → Social media presence → Email marketing → 150% revenue increase in 6 months

Now apply this pattern to my situation:
Topic: "${topic}"`;
        
        if (audience) {
            prompt += `\nTarget: ${audience}`;
        }
        
        if (goal) {
            prompt += `\nGoal: ${goal}`;
        }
        
        if (context) {
            prompt += `\nContext: ${context}`;
        }
        
        prompt += `\nSolution: [Your detailed response here]

Provide a concrete step-by-step pathway similar to the examples above`;
        
        if (format) {
            prompt += `, formatted as ${format}`;
        }
        
        if (constraints) {
            prompt += `, while respecting these constraints: ${constraints}`;
        }
        
        prompt += `. Focus on specific, actionable steps with realistic timelines and expected outcomes.`;
        
        return prompt;
    }

    generateSelfReflectionPrompt(topic, audience, goal, context, format, constraints) {
        let prompt = `Help me with "${topic}" using a self-reflection and iteration approach. `;
        
        if (audience) {
            prompt += `Keep in mind the target audience: ${audience}. `;
        }
        
        if (goal) {
            prompt += `The desired outcome is: ${goal}. `;
        }
        
        if (context) {
            prompt += `Relevant context: ${context}. `;
        }
        
        prompt += `Please follow this process:

1. First, provide your initial response and recommendations for achieving this goal.

2. Then, critically evaluate your own response by asking:
   - What assumptions did I make?
   - What important factors might I have missed?
   - Are there alternative approaches that could be more effective?
   - What potential risks or downsides should be considered?

3. Based on your self-evaluation, provide an improved and more comprehensive response.

4. Finally, suggest 2-3 specific ways I can validate or test your recommendations before fully committing to them.`;
        
        if (format) {
            prompt += ` Structure your response using ${format}.`;
        }
        
        if (constraints) {
            prompt += ` Remember to work within these constraints: ${constraints}.`;
        }
        
        return prompt;
    }

    displayPrompts(prompts) {
        const promptsContainer = document.getElementById('promptsContainer');
        if (!promptsContainer) {
            console.error('Prompts container not found');
            return;
        }

        promptsContainer.innerHTML = '';

        prompts.forEach((prompt, index) => {
            const promptCard = this.createPromptCard(prompt, index);
            promptsContainer.appendChild(promptCard);
        });

        // Animate cards in
        setTimeout(() => {
            const cards = document.querySelectorAll('.prompt-card');
            cards.forEach((card, index) => {
                setTimeout(() => {
                    card.classList.add('fade-in');
                }, index * 200);
            });
        }, 100);

        console.log('Prompts displayed:', prompts.length);
    }

    createPromptCard(prompt, index) {
        const card = document.createElement('div');
        card.className = 'prompt-card';
        
        const copyBtnId = `copy-btn-${index}`;
        
        card.innerHTML = `
            <div class="prompt-header">
                <div class="prompt-type-container">
                    <div class="prompt-framework-icon">${prompt.framework.icon}</div>
                    <div class="prompt-type-info">
                        <div class="prompt-type-name">${prompt.framework.name}</div>
                        <div class="prompt-type-description">${prompt.framework.description}</div>
                    </div>
                </div>
                <button class="copy-btn" id="${copyBtnId}">
                    <span class="copy-text">Copy</span>
                </button>
            </div>
            <div class="prompt-content">${prompt.content}</div>
        `;

        // Add event listener to the copy button
        const copyBtn = card.querySelector(`#${copyBtnId}`);
        copyBtn.addEventListener('click', (e) => {
            e.preventDefault();
            this.copyPrompt(copyBtn, prompt.content);
        });

        return card;
    }

    copyPrompt(button, content) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(content).then(() => {
                this.handleCopySuccess(button);
            }).catch(() => {
                this.fallbackCopy(content, button);
            });
        } else {
            this.fallbackCopy(content, button);
        }
    }

    fallbackCopy(content, button) {
        const textArea = document.createElement('textarea');
        textArea.value = content;
        document.body.appendChild(textArea);
        textArea.select();

        try {
            document.execCommand('copy');
            this.handleCopySuccess(button);
        } catch (err) {
            this.showToast('Failed to copy prompt');
        } finally {
            document.body.removeChild(textArea);
        }
    }

    handleCopySuccess(button) {
        const copyText = button.querySelector('.copy-text');
        copyText.textContent = 'Copied!';
        button.classList.add('copied');

        this.showToast('Prompt copied to clipboard!');

        setTimeout(() => {
            copyText.textContent = 'Copy';
            button.classList.remove('copied');
        }, 2000);
    }

    setLoading(button, isLoading) {
        if (!button) return;
        
        const btnText = button.querySelector('.btn-text');
        const spinner = button.querySelector('.loading-spinner');

        if (isLoading) {
            button.disabled = true;
            button.classList.add('loading');
            if (btnText) btnText.style.opacity = '0';
            if (spinner) spinner.classList.remove('hidden');
        } else {
            button.disabled = false;
            button.classList.remove('loading');
            if (btnText) btnText.style.opacity = '1';
            if (spinner) spinner.classList.add('hidden');
        }
    }

    showToast(message) {
        const toast = document.getElementById('toast');
        const toastMessage = toast.querySelector('.toast-message');
        if (toast && toastMessage) {
            toastMessage.textContent = message;
            toast.classList.add('show');

            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        }
    }

    resetWizard() {
        console.log('Resetting wizard...');
        
        // Reset data
        this.currentStep = 1;
        this.userResponses = {
            topic: '',
            audience: '',
            goal: '',
            context: '',
            format: '',
            constraints: ''
        };

        // Reset form inputs
        const topicInput = document.getElementById('topicInput');
        if (topicInput) {
            topicInput.value = '';
        }

        this.contextQuestions.forEach(question => {
            const input = document.getElementById(question.id + 'Input');
            if (input) {
                input.value = '';
                input.classList.remove('error', 'valid');
            }
        });

        // Reset buttons
        const continueBtn = document.getElementById('continueBtn');
        const generateBtn = document.getElementById('generatePromptsBtn');
        
        if (continueBtn) {
            continueBtn.disabled = true;
            continueBtn.classList.add('disabled');
        }
        
        if (generateBtn) {
            generateBtn.disabled = true;
            generateBtn.classList.add('disabled');
        }

        // Show first step
        this.showStep(1);
        this.updateProgress();
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing app...');
    window.advancedPromptGenerator = new AdvancedPromptGenerator();
});