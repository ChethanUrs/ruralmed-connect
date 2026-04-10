import { GoogleGenerativeAI } from "@google/generative-ai";

document.addEventListener('DOMContentLoaded', () => {
    // 1. Navbar Scroll Effect
    const nav = document.getElementById('main-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            nav.style.width = '70%';
            nav.style.borderRadius = '20px';
            nav.style.background = 'rgba(10, 14, 28, 0.8)';
            nav.style.boxShadow = '0 10px 40px rgba(0, 0, 0, 0.6)';
        } else {
            nav.style.width = '90%';
            nav.style.borderRadius = '50px';
            nav.style.background = 'rgba(255, 255, 255, 0.05)';
            nav.style.boxShadow = '0 10px 40px rgba(0, 0, 0, 0.4)';
        }
    });

    // 2. Intersection Observer for Card Entrance
    const cards = document.querySelectorAll('.card');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px'
    };

    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                cardObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = `all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) ${index * 0.1}s`;
        cardObserver.observe(card);
    });

    // 3. Chatbot Bubble Click
    const chatbot = document.getElementById('chatbot');
    chatbot.addEventListener('click', () => {
        alert('Welcome to RuralMed-AI Assistant! How can I help you today?');
    });

    // 4. Smooth Interaction on Buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            // Light ripple effect could be added here
        });
    });

    // 5. Stat Counter Simulation
    const stats = document.querySelectorAll('.stat-val');
    const animateStats = () => {
        stats.forEach(stat => {
            const text = stat.innerText;
            if (text.includes('/')) return; // Skip 24/7
            if (text === 'Free') return; // Skip Free
            if (text === 'AI Powered') return; // Skip AI Powered
            
            // Just a placeholder if we had numbers
        });
    };
    
    // 6. Smooth Scroll for Nav Links
    document.querySelectorAll('.nav-links a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // 7. Interactive Mouse Blobs
    const b1 = document.querySelector('.blob-1');
    const b2 = document.querySelector('.blob-2');
    const b3 = document.querySelector('.blob-3');
    
    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 60;
        const y = (e.clientY / window.innerHeight - 0.5) * 60;
        
        b1.style.transform = `translate(${x}px, ${y}px)`;
        b2.style.transform = `translate(${-x * 2}px, ${-y * 2}px)`;
        b3.style.transform = `translate(${x * 0.5}px, ${-y * 0.5}px)`;
    });

    // 8. Symptom Checker Logic
    const submitBtn = document.getElementById('submit-checker');
    const symptomInput = document.getElementById('symptom-input');
    const loader = document.getElementById('loader');
    const resultCard = document.getElementById('result-card');
    const emergencyBox = document.getElementById('emergency-alert');
    const chips = document.querySelectorAll('.chip');

    // Chip toggle
    chips.forEach(chip => {
        chip.addEventListener('click', () => {
            chip.classList.toggle('active');
            const currentVal = symptomInput.value;
            const chipText = chip.innerText;
            
            if (chip.classList.contains('active')) {
                symptomInput.value = currentVal ? `${currentVal}, ${chipText}` : chipText;
            }
        });
    });

    if (submitBtn) {
        submitBtn.addEventListener('click', () => {
            if (!symptomInput.value.trim()) {
                alert('Please describe your symptoms first.');
                return;
            }

            // Show loader, hide previous results
            submitBtn.classList.add('hidden');
            loader.classList.remove('hidden');
            resultCard.classList.add('hidden');
            emergencyBox.classList.add('hidden');

            // Simulate AI Thinking
            setTimeout(() => {
                const input = symptomInput.value.toLowerCase();
                loader.classList.add('hidden');
                submitBtn.classList.remove('hidden');

                if (input.includes('chest pain') || input.includes('breath') || input.includes('heart')) {
                    emergencyBox.classList.remove('hidden');
                } else {
                    resultCard.classList.remove('hidden');
                    generateMockResult(input);
                }
            }, 2000);
        });
    }

    function generateMockResult(input) {
        const cond = document.getElementById('possible-condition');
        const urgency = document.getElementById('urgency-badge');
        const tips = document.getElementById('care-tips');
        const advice = document.getElementById('doctor-advice-text');

        if (input.includes('fever') || input.includes('cold')) {
            cond.innerText = "Viral Fever / Common Cold";
            urgency.innerText = "Medium";
            urgency.className = "badge badge-medium";
            tips.innerHTML = "<li>Drink warm fluids</li><li>Rest for 24 hours</li><li>Paracetamol if temp > 100F</li>";
            advice.innerText = "Consult a doctor if fever lasts more than 3 days.";
        } else if (input.includes('headache')) {
            cond.innerText = "Tension Headache";
            urgency.innerText = "Low";
            urgency.className = "badge badge-low";
            tips.innerHTML = "<li>Hydrate well</li><li>Scalp massage</li><li>Dark room rest</li>";
            advice.innerText = "Usually resolves with rest. See doctor if pain is intense.";
        } else {
            cond.innerText = "Mild Infection / Fatigue";
            urgency.innerText = "Low";
            urgency.className = "badge badge-low";
            tips.innerHTML = "<li>Balanced diet</li><li>8 hours sleep</li><li>Light exercise</li>";
            advice.innerText = "Monitor symptoms and rest.";
        }
    }

    // 9. Medicine Info Logic
    const medSearchInput = document.getElementById('med-search');
    const medSearchBtn = document.getElementById('search-btn');
    const medLoader = document.getElementById('med-loader');
    const medCardContainer = document.getElementById('med-card-container');
    const medChips = document.querySelectorAll('.med-chip');

    const medData = {
        'paracetamol': {
            name: 'Paracetamol',
            cat: 'Analgesic & Antipyretic',
            usage: 'Used for relieving pain and reducing fever.',
            dosage: 'Adults: 500mg-1g every 4-6 hours. Do not exceed 4g in 24 hours.',
            side: ['Nausea', 'Skin rash (rare)', 'Liver issues with overdose'],
            dos: ['Take after food', 'Stay hydrated'],
            donts: ['Don\'t consume alcohol', 'Don\'t take other paracetamol products'],
            prescription: false
        },
        'azithromycin': {
            name: 'Azithromycin',
            cat: 'Antibiotic',
            usage: 'Used to treat various bacterial infections like pneumonia and bronchitis.',
            dosage: 'Typically 500mg once daily for 3 to 5 days.',
            side: ['Diarrhea', 'Nausea', 'Abdominal pain'],
            dos: ['Complete the full course', 'Take with or without food'],
            donts: ['Don\'t skip doses', 'Don\'t take with antacids containing Al or Mg'],
            prescription: true
        },
        'metformin': {
            name: 'Metformin',
            cat: 'Anti-diabetic',
            usage: 'First-line medication for the treatment of type 2 diabetes.',
            dosage: 'Usually starts with 500mg once or twice daily with meals.',
            side: ['Metallic taste', 'Heartburn', 'Bloating'],
            dos: ['Take with meals', 'Monitor blood sugar'],
            donts: ['Don\'t drink excessive alcohol', 'Don\'t skip meals'],
            prescription: true
        },
        'ibuprofen': {
            name: 'Ibuprofen',
            cat: 'NSAID (Painkiller)',
            usage: 'Reduces hormones that cause inflammation and pain in the body.',
            dosage: 'Adults: 200-400mg every 4-6 hours. Max 1200mg/day.',
            side: ['Stomach upset', 'Dizziness', 'Ringing in ears'],
            dos: ['Take with milk or food', 'Use lowest effective dose'],
            donts: ['Don\'t take on empty stomach', 'Don\'t take if you have asthma'],
            prescription: false
        }
    };

    function displayMedicine(name) {
        const data = medData[name.toLowerCase()];
        if (!data) {
            alert('Medicine information not found. Try Paracetamol or Metformin.');
            return;
        }

        medLoader.classList.remove('hidden');
        medCardContainer.classList.add('hidden');
        medCardContainer.classList.remove('appear');

        setTimeout(() => {
            medLoader.classList.add('hidden');
            
            // Fill data
            document.getElementById('display-med-name').innerText = data.name;
            document.getElementById('display-med-cat').innerText = data.cat;
            document.getElementById('display-med-usage').innerText = data.usage;
            document.getElementById('display-med-dosage').innerText = data.dosage;
            
            const sideUl = document.getElementById('display-med-side');
            sideUl.innerHTML = data.side.map(s => `<li>${s}</li>`).join('');
            
            const doUl = document.getElementById('display-med-do');
            doUl.innerHTML = `<li>${data.dos[0]}</li><li>${data.donts[0]}</li>`;

            const pBadge = document.getElementById('prescription-badge');
            if (data.prescription) {
                pBadge.innerText = 'Prescription Needed';
                pBadge.classList.add('needed');
            } else {
                pBadge.innerText = 'Prescription Not Needed';
                pBadge.classList.remove('needed');
            }

            medCardContainer.classList.remove('hidden');
            setTimeout(() => {
                medCardContainer.classList.add('appear');
            }, 10);
        }, 1500);
    }

    if (medSearchBtn) {
        medSearchBtn.addEventListener('click', () => {
            const query = medSearchInput.value.trim();
            if (query) displayMedicine(query);
        });
    }

    medChips.forEach(chip => {
        chip.addEventListener('click', () => {
            displayMedicine(chip.innerText);
        });
    });

    // 10. PHC Finder Logic
    const phcResults = document.getElementById('phc-results');
    const phcFilters = document.querySelectorAll('.filter-chip');
    const getGpsBtn = document.getElementById('get-gps');

    const phcs = [
        {
            name: 'Kadakola PHC',
            type: 'PHC',
            address: 'Kadakola Village, Nanjangud Road, Mysuru',
            phone: '0821-2591234',
            open: true,
            dist: '2.5 km',
            tags: ['PHC', 'Government', '24hr']
        },
        {
            name: 'Varuna Government Hospital',
            type: 'Government',
            address: 'Varuna, T. Narasipura Road, Mysuru',
            phone: '0821-2584321',
            open: true,
            dist: '4.8 km',
            tags: ['Government', 'Emergency', '24hr']
        },
        {
            name: 'Jayapura PHC',
            type: 'PHC',
            address: 'Jayapura, H.D. Kote Road, Mysuru',
            phone: '0821-2576543',
            open: false,
            dist: '7.2 km',
            tags: ['PHC', 'Government']
        },
        {
            name: 'Mysuru City Central Hospital',
            type: 'Government',
            address: 'Nazarbad, Mysuru City',
            phone: '0821-2521100',
            open: true,
            dist: '1.1 km',
            tags: ['Government', 'Emergency', '24hr']
        },
        {
            name: 'K.R. Hospital (District)',
            type: 'Government',
            address: 'Sayyaji Rao Road, Mysuru',
            phone: '0821-2410100',
            open: true,
            dist: '0.8 km',
            tags: ['Government', 'Emergency', '24hr']
        }
    ];

    function renderPHCs(filter = 'All') {
        if (!phcResults) return;
        
        phcResults.innerHTML = '';
        const filtered = filter === 'All' ? phcs : phcs.filter(p => p.tags.includes(filter));

        filtered.forEach((p, index) => {
            const card = document.createElement('div');
            card.className = 'phc-card';
            card.style.animationDelay = `${index * 0.1}s`;
            
            card.innerHTML = `
                <div class="phc-card-top">
                    <div class="phc-name">
                        <span class="phc-type">${p.type}</span>
                        <h3>${p.name}</h3>
                        <p class="phc-address">📍 ${p.address}</p>
                    </div>
                    <span class="status-badge ${p.open ? 'status-open' : 'status-closed'}">
                        ${p.open ? 'OPEN NOW' : 'CLOSED'}
                    </span>
                </div>
                <div class="phc-meta">
                    <a href="tel:${p.phone}" class="phc-phone">📞 ${p.phone}</a>
                    <span class="phc-dist">🚗 ${p.dist}</span>
                </div>
                <div class="phc-btns">
                    <button class="maps-btn">Get Directions</button>
                    <button class="secondary-btn" style="padding: 0.6rem 1rem; font-size: 0.8rem;">View Details</button>
                </div>
            `;
            phcResults.appendChild(card);
        });
    }

    if (phcResults) {
        renderPHCs();

        phcFilters.forEach(btn => {
            btn.addEventListener('click', () => {
                phcFilters.forEach(f => f.classList.remove('active'));
                btn.classList.add('active');
                renderPHCs(btn.dataset.type || 'All');
            });
        });

        if (getGpsBtn) {
            getGpsBtn.addEventListener('click', () => {
                getGpsBtn.innerHTML = '⌛ Locating...';
                setTimeout(() => {
                    getGpsBtn.innerHTML = '🎯 Location Found';
                    renderPHCs();
                }, 1500);
            });
        }
    }

    // 11. Emergency Page Logic
    const aidInput = document.getElementById('first-aid-input');
    const aidBtn = document.getElementById('get-aid-btn');
    const aidResponse = document.getElementById('aid-response');
    const aidContent = document.getElementById('aid-content');
    const tipChips = document.querySelectorAll('.tip-chip');

    const firstAidData = {
        'choking': [
            'Stand behind the person and wrap your arms around their waist.',
            'Make a fist and place it just above their navel.',
            'Perform quick, upward thrusts (Heimlich maneuver).',
            'Continue until the object is forced out.'
        ],
        'bleeding': [
            'Apply direct pressure to the wound with a clean cloth.',
            'Keep pressure constant until bleeding stops.',
            'If blood soaks through, add another cloth on top.',
            'Elevate the limb if possible.'
        ],
        'fainting': [
            'Lay the person flat on their back.',
            'Elevate their legs about 12 inches.',
            'Check for breathing; if not breathing, start CPR.',
            'Loosen restrictive clothing.'
        ],
        'burns': [
            'Hold the burn under cool (not cold) running water for 10-15 mins.',
            'Remove rings or tight items from the burned area.',
            'Don\'t break blisters.',
            'Apply a loose sterile bandage.'
        ]
    };

    function showFirstAid(topic) {
        const key = topic.toLowerCase();
        let steps = firstAidData[key];
        
        if (!steps) {
            steps = [
                'Stay calm and ensure the area is safe.',
                'Check if the person is conscious and breathing.',
                'Primary goal: Keep the person stable until 108 arrives.',
                'Description received. AI advising to monitor vitals.'
            ];
        }

        aidResponse.classList.remove('hidden');
        aidContent.innerHTML = `<ul>${steps.map(s => `<li>${s}</li>`).join('')}</ul>`;
        aidResponse.scrollIntoView({ behavior: 'smooth' });
    }

    if (aidBtn) {
        aidBtn.addEventListener('click', () => {
            const query = aidInput.value.trim();
            if (query) showFirstAid(query);
        });
    }

    tipChips.forEach(chip => {
        chip.addEventListener('click', () => {
            showFirstAid(chip.innerText);
        });
    });

    // Simulate alarm sound visual feedback
    if (document.body.classList.contains('emergency-page')) {
        console.log("Emergency Mode Active: Simulating alarm signal...");
    }

    // 12. AI Chatbot Logic
    const chatToggle = document.getElementById('chatbot-toggle');
    const chatPopup = document.getElementById('chat-popup');
    const closeChat = document.getElementById('close-chat');
    const chatHistory = document.getElementById('chat-history');
    const userInput = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');
    const typingIndicator = document.getElementById('typing-indicator');
    const chatEmergencyArea = document.getElementById('chat-emergency-area');

    // Initialize Gemini (using global RURALMED_CONFIG from config.js)
    const genAI = new GoogleGenerativeAI(RURALMED_CONFIG.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ 
        model: RURALMED_CONFIG.MODEL_NAME,
        systemInstruction: `You are the RuralMed Assistant, a healthcare guide for rural Karnataka, India. 
        1. Always be professional, empathetic, and clear.
        2. Speak in simple English and provide Kannada translations for key medical advice.
        3. If a user describes an accident, heart attack, or life-threatening bleeding, start your response with "EMERGENCY DETECTED" and tell them to CALL 108.
        4. Recommend Public Health Centers (PHC) for non-emergency issues.
        5. Never give specific drug dosages; tell them to consult a PHC doctor.`
    });

    if (chatToggle) {
        chatToggle.addEventListener('click', () => {
            chatPopup.classList.toggle('hidden');
        });

        closeChat.addEventListener('click', () => {
            chatPopup.classList.add('hidden');
        });

        const appendMessage = (text, sender) => {
            const msg = document.createElement('div');
            msg.className = sender === 'user' ? 'user-msg' : 'bot-msg';
            msg.innerText = text;
            chatHistory.appendChild(msg);
            chatHistory.scrollTop = chatHistory.scrollHeight;
        };

        const generateAIResponse = async (text) => {
            typingIndicator.classList.remove('hidden');
            chatHistory.scrollTop = chatHistory.scrollHeight;

            try {
                const result = await model.generateContent(text);
                const response = await result.response;
                const aiText = response.text();
                
                typingIndicator.classList.add('hidden');

                // Auto-trigger emergency button if AI detects urgency
                if (aiText.toUpperCase().includes('EMERGENCY') || aiText.includes('108')) {
                    chatEmergencyArea.classList.remove('hidden');
                }

                return aiText;
            } catch (error) {
                console.error("Gemini Error:", error);
                typingIndicator.classList.add('hidden');
                return "I'm having trouble connecting to the network. Please check your internet or visit your nearest PHC in person.";
            }
        };

        const handleSend = async () => {
            const text = userInput.value.trim();
            if (!text) return;

            appendMessage(text, 'user');
            userInput.value = '';

            const response = await generateAIResponse(text);
            appendMessage(response, 'bot');
        };

        sendBtn.addEventListener('click', handleSend);
        userInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleSend();
        });
    }
});
