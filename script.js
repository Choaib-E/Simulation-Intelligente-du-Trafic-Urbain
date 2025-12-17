const translations = {
            fr: {
                start: "Démarrer", pause: "Pause", viewMode: "Mode Vue", theme: "Mode Clair",
                launch: "Lancer la simulation", simTitle: "Simulation Interactive",
                simSubtitle: "Contrôlez et observez le système en temps réel",
                controls: "Contrôles", density: "Densité du trafic", speed: "Vitesse de simulation",
                greenTime: "Durée feu vert (sec)", aiMode: "Mode IA", adaptive: "IA Adaptative",
                fixed: "Temps Fixe", manual: "Manuel", stats: "Statistiques",
                vehicles: "Véhicules en circulation", waitTime: "Temps d'attente moyen",
                efficiency: "Efficacité du système", congestion: "Embouteillages détectés",
                lightState: "État des feux", north: "Nord", south: "Sud", east: "Est", west: "Ouest",
                howWorks: "Comment fonctionne le système ?",
                advancedTech: "Technologie d'intelligence artificielle avancée",
                detection: "Détection en Temps Réel",
                detectionDesc: "Des capteurs IoT et caméras IA détectent le nombre de véhicules, la vitesse moyenne et les files d'attente à chaque intersection.",
                analysis: "Analyse Prédictive",
                analysisDesc: "L'IA analyse les patterns de trafic, prédit les embouteillages et ajuste les feux en conséquence pour optimiser le flux.",
                optimization: "Optimisation Dynamique",
                optimizationDesc: "Le système ajuste automatiquement la durée des feux verts selon la densité du trafic pour maximiser la fluidité.",
                communication: "Communication V2X",
                communicationDesc: "Les véhicules connectés communiquent avec le système pour une coordination parfaite et une réduction des accidents.",
                benefits: "Avantages du Système", measurable: "Des bénéfices mesurables pour la ville",
                reduction: "Réduction des embouteillages",
                reductionDesc: "Jusqu'à 40% de réduction du temps d'attente aux intersections grâce à l'optimisation IA des cycles de feux.",
                emissions: "Baisse des émissions CO₂",
                emissionsDesc: "Diminution de 25% des émissions polluantes en réduisant les arrêts et démarrages fréquents des véhicules.",
                timeGain: "Gain de temps",
                timeGainDesc: "Économie moyenne de 15 minutes par trajet en heures de pointe pour les usagers de la ville.",
                safety: "Amélioration de la sécurité",
                safetyDesc: "Réduction de 30% des accidents aux intersections grâce à une meilleure coordination du trafic.",
                energy: "Économies d'énergie",
                energyDesc: "Réduction de 20% de la consommation de carburant des véhicules grâce à une circulation plus fluide.",
                data: "Données analytiques",
                dataDesc: "Collecte et analyse de données pour améliorer continuellement le système et planifier les infrastructures.",
                developer: "Développeur du Projet", copyright: "Système de Trafic Urbain Intelligent",
                aiSim: "Simulation basée sur l'Intelligence Artificielle"
            },
            en: {
                start: "Start", pause: "Pause", viewMode: "View Mode", theme: "Light Mode",
                launch: "Launch simulation", simTitle: "Interactive Simulation",
                simSubtitle: "Control and observe the system in real time",
                controls: "Controls", density: "Traffic density", speed: "Simulation speed",
                greenTime: "Green light duration (sec)", aiMode: "AI Mode", adaptive: "Adaptive AI",
                fixed: "Fixed Time", manual: "Manual", stats: "Statistics",
                vehicles: "Vehicles in circulation", waitTime: "Average wait time",
                efficiency: "System efficiency", congestion: "Traffic jams detected",
                lightState: "Traffic light status", north: "North", south: "South", east: "East", west: "West",
                howWorks: "How does the system work?",
                advancedTech: "Advanced artificial intelligence technology",
                detection: "Real-Time Detection",
                detectionDesc: "IoT sensors and AI cameras detect the number of vehicles, average speed and queues at each intersection.",
                analysis: "Predictive Analysis",
                analysisDesc: "AI analyzes traffic patterns, predicts congestion and adjusts lights accordingly to optimize flow.",
                optimization: "Dynamic Optimization",
                optimizationDesc: "The system automatically adjusts green light duration based on traffic density to maximize flow.",
                communication: "V2X Communication",
                communicationDesc: "Connected vehicles communicate with the system for perfect coordination and accident reduction.",
                benefits: "System Benefits", measurable: "Measurable benefits for the city",
                reduction: "Traffic reduction",
                reductionDesc: "Up to 40% reduction in waiting time at intersections through AI optimization of light cycles.",
                emissions: "Lower CO₂ emissions",
                emissionsDesc: "25% reduction in polluting emissions by reducing frequent stops and starts of vehicles.",
                timeGain: "Time savings",
                timeGainDesc: "Average savings of 15 minutes per trip during rush hour for city users.",
                safety: "Improved safety",
                safetyDesc: "30% reduction in accidents at intersections through better traffic coordination.",
                energy: "Energy savings",
                energyDesc: "20% reduction in vehicle fuel consumption through smoother traffic flow.",
                data: "Analytical data",
                dataDesc: "Data collection and analysis to continuously improve the system and plan infrastructure.",
                developer: "Project Developer", copyright: "Intelligent Urban Traffic System",
                aiSim: "Simulation based on Artificial Intelligence"
            }
        };

        let currentLang = 'fr';
        let viewMode = 'realistic';
        let isDarkMode = true;

        function toggleTheme() {
            isDarkMode = !isDarkMode;
            document.body.classList.toggle('light-mode');
            
            const themeText = currentLang === 'fr' 
                ? (isDarkMode ? 'Mode Clair' : 'Mode Sombre')
                : (isDarkMode ? 'Light Mode' : 'Dark Mode');
            const themeIcon = isDarkMode ? '☀️' : '🌙';
            
            document.getElementById('themeBtn').innerHTML = `${themeIcon} <span data-lang="theme">${themeText}</span>`;
        }

        document.getElementById('themeBtn').addEventListener('click', toggleTheme);

        function switchLanguage() {
            currentLang = currentLang === 'fr' ? 'en' : 'fr';
            document.getElementById('langBtn').textContent = currentLang === 'fr' ? '🌐 English' : '🌐 Français';
            
            document.querySelectorAll('[data-lang]').forEach(el => {
                const key = el.getAttribute('data-lang');
                if (translations[currentLang][key]) {
                    el.textContent = translations[currentLang][key];
                }
            });

            document.getElementById('mainTitle').textContent = currentLang === 'fr' 
                ? "🚦 Système de Trafic Urbain Intelligent - IA"
                : "🚦 Intelligent Urban Traffic System - AI";
            document.getElementById('heroTitle').textContent = currentLang === 'fr'
                ? "Gestion Intelligente du Trafic"
                : "Intelligent Traffic Management";
            document.getElementById('heroDesc').textContent = currentLang === 'fr'
                ? "Simulation en temps réel d'un système de gestion du trafic urbain basé sur l'intelligence artificielle pour optimiser la fluidité et réduire les embouteillages"
                : "Real-time simulation of an AI-based urban traffic management system to optimize flow and reduce congestion";
            
            const themeText = currentLang === 'fr' 
                ? (isDarkMode ? 'Mode Clair' : 'Mode Sombre')
                : (isDarkMode ? 'Light Mode' : 'Dark Mode');
            const themeIcon = isDarkMode ? '☀️' : '🌙';
            document.getElementById('themeBtn').innerHTML = `${themeIcon} <span data-lang="theme">${themeText}</span>`;
        }

        document.getElementById('langBtn').addEventListener('click', switchLanguage);

        document.getElementById('viewModeBtn').addEventListener('click', () => {
            viewMode = viewMode === 'realistic' ? 'schematic' : 'realistic';
            const text = currentLang === 'fr' ? 'Mode Vue' : 'View Mode';
            document.getElementById('viewModeBtn').innerHTML = viewMode === 'realistic' 
                ? `🎨 <span data-lang="viewMode">${text}</span>` 
                : `🗺️ <span data-lang="viewMode">${text}</span>`;
        });

        const canvas = document.getElementById('trafficCanvas');
        const ctx = canvas.getContext('2d');
        
        function resizeCanvas() {
            const container = canvas.parentElement;
            canvas.width = container.offsetWidth - 40;
            canvas.height = 800;
        }
        
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        let config = {
            density: 50,
            speed: 1,
            greenTime: 5,
            mode: 'ai',
            isRunning: false
        };

        let trafficLights = {
            north: { state: 'red', timer: 0, queue: [], direction: 'vertical' },
            south: { state: 'red', timer: 0, queue: [], direction: 'vertical' },
            east: { state: 'green', timer: config.greenTime, queue: [], direction: 'horizontal' },
            west: { state: 'green', timer: config.greenTime, queue: [], direction: 'horizontal' }
        };

        let vehicles = [];
        let vehicleId = 0;
        let stats = { totalVehicles: 0, avgWaitTime: 0, efficiency: 0, congestion: 0 };

        const LANE_WIDTH = 40;
        const ROAD_WIDTH = 160;

        class Vehicle {
            constructor(direction) {
                this.id = vehicleId++;
                this.direction = direction;
                this.position = this.getStartPosition();
                this.speed = 2 + Math.random() * 1;
                this.baseSpeed = this.speed;
                this.waitTime = 0;
                this.color = this.getRandomColor();
                this.width = 25;
                this.height = 40;
                this.stopped = false;
            }

            getStartPosition() {
                const centerX = canvas.width / 2;
                const centerY = canvas.height / 2;
                
                switch(this.direction) {
                    case 'north': return { x: centerX - LANE_WIDTH/2, y: canvas.height + 50 };
                    case 'south': return { x: centerX + LANE_WIDTH/2, y: -50 };
                    case 'east': return { x: -50, y: centerY - LANE_WIDTH/2 };
                    case 'west': return { x: canvas.width + 50, y: centerY + LANE_WIDTH/2 };
                }
            }

            getRandomColor() {
                const colors = ['#FF006E', '#00D9FF', '#7B2CBF', '#06FFA5', '#FFB800', '#FF6B35', '#F72585', '#4CC9F0'];
                return colors[Math.floor(Math.random() * colors.length)];
            }

            checkCollision() {
                for (let other of vehicles) {
                    if (other.id === this.id) continue;
                    const distance = this.getDistanceTo(other);
                    if (distance < 50 && this.isInFront(other)) return true;
                }
                return false;
            }

            getDistanceTo(other) {
                if (this.direction !== other.direction) return Infinity;
                switch(this.direction) {
                    case 'north': return other.position.y - this.position.y;
                    case 'south': return this.position.y - other.position.y;
                    case 'east': return other.position.x - this.position.x;
                    case 'west': return this.position.x - other.position.x;
                }
                return Infinity;
            }

            isInFront(other) {
                if (this.direction !== other.direction) return false;
                const laneThreshold = 30;
                switch(this.direction) {
                    case 'north': return Math.abs(this.position.x - other.position.x) < laneThreshold && other.position.y < this.position.y;
                    case 'south': return Math.abs(this.position.x - other.position.x) < laneThreshold && other.position.y > this.position.y;
                    case 'east': return Math.abs(this.position.y - other.position.y) < laneThreshold && other.position.x > this.position.x;
                    case 'west': return Math.abs(this.position.y - other.position.y) < laneThreshold && other.position.x < this.position.x;
                }
                return false;
            }

            update() {
                const centerX = canvas.width / 2;
                const centerY = canvas.height / 2;
                const stopDistance = 120;
                let canMove = true;
                let distanceToIntersection;

                switch(this.direction) {
                    case 'north':
                        distanceToIntersection = this.position.y - centerY;
                        if (distanceToIntersection > 0 && distanceToIntersection < stopDistance) {
                            if (trafficLights.north.state === 'red' || trafficLights.north.state === 'yellow') {
                                canMove = false;
                                this.stopped = true;
                                this.waitTime++;
                            }
                        }
                        break;
                    case 'south':
                        distanceToIntersection = centerY - this.position.y;
                        if (distanceToIntersection > 0 && distanceToIntersection < stopDistance) {
                            if (trafficLights.south.state === 'red' || trafficLights.south.state === 'yellow') {
                                canMove = false;
                                this.stopped = true;
                                this.waitTime++;
                            }
                        }
                        break;
                    case 'east':
                        distanceToIntersection = centerX - this.position.x;
                        if (distanceToIntersection > 0 && distanceToIntersection < stopDistance) {
                            if (trafficLights.east.state === 'red' || trafficLights.east.state === 'yellow') {
                                canMove = false;
                                this.stopped = true;
                                this.waitTime++;
                            }
                        }
                        break;
                    case 'west':
                        distanceToIntersection = this.position.x - centerX;
                        if (distanceToIntersection > 0 && distanceToIntersection < stopDistance) {
                            if (trafficLights.west.state === 'red' || trafficLights.west.state === 'yellow') {
                                canMove = false;
                                this.stopped = true;
                                this.waitTime++;
                            }
                        }
                        break;
                }

                if (canMove && this.checkCollision()) {
                    canMove = false;
                    this.speed = 0;
                } else if (canMove) {
                    this.speed = this.baseSpeed;
                    this.stopped = false;
                }

                if (canMove) {
                    switch(this.direction) {
                        case 'north': this.position.y -= this.speed * config.speed; break;
                        case 'south': this.position.y += this.speed * config.speed; break;
                        case 'east': this.position.x += this.speed * config.speed; break;
                        case 'west': this.position.x -= this.speed * config.speed; break;
                    }
                }
            }

            draw() {
                ctx.save();
                viewMode === 'realistic' ? this.drawRealistic() : this.drawSchematic();
                ctx.restore();
            }

            drawRealistic() {
                ctx.translate(this.position.x, this.position.y);
                let angle = 0;
                switch(this.direction) {
                    case 'north': angle = 0; break;
                    case 'south': angle = Math.PI; break;
                    case 'east': angle = Math.PI/2; break;
                    case 'west': angle = -Math.PI/2; break;
                }
                ctx.rotate(angle);
                
                // Corps de la voiture
                ctx.fillStyle = this.color;
                ctx.shadowBlur = this.stopped ? 5 : 10;
                ctx.shadowColor = this.color;
                ctx.fillRect(-this.width/2, -this.height/2, this.width, this.height);
                
                // Pare-brise
                ctx.fillStyle = 'rgba(100, 200, 255, 0.5)';
                ctx.fillRect(-this.width/3, -this.height/3, this.width*0.66, this.height*0.3);
                
                // Phares avant (en avant de la voiture, pas en arrière)
                if (!this.stopped) {
                    ctx.fillStyle = '#FFFF00';
                    ctx.shadowBlur = 15;
                    ctx.shadowColor = '#FFFF00';
                    // Les phares sont maintenant placés en AVANT (vers le haut avec angle 0)
                    ctx.fillRect(-this.width/2 + 3, -this.height/2 + 2, 6, 6);
                    ctx.fillRect(this.width/2 - 9, -this.height/2 + 2, 6, 6);
                }
                
                // Feux arrière (quand la voiture est arrêtée)
                if (this.stopped) {
                    ctx.fillStyle = '#FF0000';
                    ctx.shadowBlur = 10;
                    ctx.shadowColor = '#FF0000';
                    // Feux arrière en arrière de la voiture
                    ctx.fillRect(-this.width/2 + 3, this.height/2 - 8, 6, 6);
                    ctx.fillRect(this.width/2 - 9, this.height/2 - 8, 6, 6);
                }
                ctx.shadowBlur = 0;
            }

            drawSchematic() {
                ctx.translate(this.position.x, this.position.y);
                let angle = 0;
                switch(this.direction) {
                    case 'north': angle = 0; break;
                    case 'south': angle = Math.PI; break;
                    case 'east': angle = Math.PI/2; break;
                    case 'west': angle = -Math.PI/2; break;
                }
                ctx.rotate(angle);
                
                ctx.fillStyle = this.stopped ? '#FF6B6B' : this.color;
                ctx.beginPath();
                ctx.moveTo(0, -this.height/2);
                ctx.lineTo(this.width/2, this.height/2);
                ctx.lineTo(0, this.height/3);
                ctx.lineTo(-this.width/2, this.height/2);
                ctx.closePath();
                ctx.fill();
                
                ctx.strokeStyle = '#FFF';
                ctx.lineWidth = 2;
                ctx.stroke();
            }

            isOffScreen() {
                return this.position.x < -100 || this.position.x > canvas.width + 100 ||
                       this.position.y < -100 || this.position.y > canvas.height + 100;
            }
        }

        function drawRoad() {
            const centerX = canvas.width / 2;
            const centerY = canvas.height / 2;

            ctx.fillStyle = isDarkMode ? '#0d4d0d' : '#90c695';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.fillStyle = isDarkMode ? '#3a3a3a' : '#555555';
            ctx.fillRect(0, centerY - ROAD_WIDTH/2, canvas.width, ROAD_WIDTH);
            ctx.fillRect(centerX - ROAD_WIDTH/2, 0, ROAD_WIDTH, canvas.height);

            ctx.fillStyle = isDarkMode ? '#4a4a4a' : '#666666';
            ctx.fillRect(centerX - ROAD_WIDTH/2, centerY - ROAD_WIDTH/2, ROAD_WIDTH, ROAD_WIDTH);

            ctx.strokeStyle = '#FFFFFF';
            ctx.lineWidth = 3;
            ctx.setLineDash([20, 15]);
            
            ctx.beginPath();
            ctx.moveTo(0, centerY);
            ctx.lineTo(centerX - ROAD_WIDTH/2, centerY);
            ctx.stroke();
            
            ctx.beginPath();
            ctx.moveTo(centerX + ROAD_WIDTH/2, centerY);
            ctx.lineTo(canvas.width, centerY);
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(centerX, 0);
            ctx.lineTo(centerX, centerY - ROAD_WIDTH/2);
            ctx.stroke();
            
            ctx.beginPath();
            ctx.moveTo(centerX, centerY + ROAD_WIDTH/2);
            ctx.lineTo(centerX, canvas.height);
            ctx.stroke();

            ctx.setLineDash([]);

            ctx.strokeStyle = '#FFB800';
            ctx.lineWidth = 3;
            
            ctx.beginPath();
            ctx.moveTo(0, centerY - ROAD_WIDTH/2);
            ctx.lineTo(canvas.width, centerY - ROAD_WIDTH/2);
            ctx.stroke();
            
            ctx.beginPath();
            ctx.moveTo(0, centerY + ROAD_WIDTH/2);
            ctx.lineTo(canvas.width, centerY + ROAD_WIDTH/2);
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(centerX - ROAD_WIDTH/2, 0);
            ctx.lineTo(centerX - ROAD_WIDTH/2, canvas.height);
            ctx.stroke();
            
            ctx.beginPath();
            ctx.moveTo(centerX + ROAD_WIDTH/2, 0);
            ctx.lineTo(centerX + ROAD_WIDTH/2, canvas.height);
            ctx.stroke();

            ctx.fillStyle = '#FFFFFF';
            const crosswalkWidth = 12;
            const crosswalkSpacing = 18;
            
            for (let i = 0; i < 6; i++) {
                ctx.fillRect(centerX - 55 + i * crosswalkSpacing, centerY - ROAD_WIDTH/2 - 35, crosswalkWidth, 30);
                ctx.fillRect(centerX - 55 + i * crosswalkSpacing, centerY + ROAD_WIDTH/2 + 5, crosswalkWidth, 30);
                ctx.fillRect(centerX + ROAD_WIDTH/2 + 5, centerY - 55 + i * crosswalkSpacing, 30, crosswalkWidth);
                ctx.fillRect(centerX - ROAD_WIDTH/2 - 35, centerY - 55 + i * crosswalkSpacing, 30, crosswalkWidth);
            }

            ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
            ctx.font = 'bold 30px Arial';
            ctx.textAlign = 'center';
            
            ctx.fillText('↑', centerX - LANE_WIDTH/2, centerY - ROAD_WIDTH/2 - 50);
            ctx.fillText('↓', centerX + LANE_WIDTH/2, centerY + ROAD_WIDTH/2 + 70);
            ctx.fillText('→', centerX + ROAD_WIDTH/2 + 60, centerY - LANE_WIDTH/2);
            ctx.fillText('←', centerX - ROAD_WIDTH/2 - 60, centerY + LANE_WIDTH/2);
        }

        function drawTrafficLights() {
            const centerX = canvas.width / 2;
            const centerY = canvas.height / 2;
            const offset = 90;
            
            const positions = [
                { x: centerX - LANE_WIDTH/2 - 25, y: centerY - offset - 20, dir: 'north', label: 'N ↑' },
                { x: centerX + LANE_WIDTH/2 + 25, y: centerY + offset + 20, dir: 'south', label: 'S ↓' },
                { x: centerX + offset + 20, y: centerY - LANE_WIDTH/2 - 25, dir: 'east', label: 'E →' },
                { x: centerX - offset - 20, y: centerY + LANE_WIDTH/2 + 25, dir: 'west', label: 'W ←' }
            ];

            positions.forEach(pos => {
                const light = trafficLights[pos.dir];
                
                ctx.fillStyle = '#444';
                ctx.fillRect(pos.x - 8, pos.y - 50, 16, 50);
                
                ctx.fillStyle = '#222';
                ctx.fillRect(pos.x - 18, pos.y - 70, 36, 55);
                
                ctx.strokeStyle = '#666';
                ctx.lineWidth = 2;
                ctx.strokeRect(pos.x - 18, pos.y - 70, 36, 55);
                
                const lightStates = [
                    { color: '#FF0040', state: 'red', y: -60 },
                    { color: '#FFB800', state: 'yellow', y: -42 },
                    { color: '#00FF88', state: 'green', y: -24 }
                ];
                
                lightStates.forEach(ls => {
                    const isActive = light.state === ls.state;
                    ctx.fillStyle = isActive ? ls.color : 'rgba(255,255,255,0.15)';
                    
                    ctx.beginPath();
                    ctx.arc(pos.x, pos.y + ls.y, 7, 0, Math.PI * 2);
                    ctx.fill();
                    
                    if (isActive) {
                        ctx.shadowBlur = 20;
                        ctx.shadowColor = ls.color;
                        ctx.fill();
                        ctx.shadowBlur = 0;
                    }
                });

                ctx.fillStyle = '#FFF';
                ctx.font = 'bold 12px Arial';
                ctx.textAlign = 'center';
                ctx.fillText(pos.label, pos.x, pos.y + 10);

                const queueCount = light.queue.length;
                if (queueCount > 0) {
                    ctx.fillStyle = light.state === 'red' ? '#FF0040' : '#FFB800';
                    ctx.font = 'bold 14px Arial';
                    ctx.fillText(`🚗${queueCount}`, pos.x, pos.y - 80);
                }
            });
        }

        function updateTrafficLights() {
            Object.keys(trafficLights).forEach(dir => {
                const light = trafficLights[dir];
                light.timer -= config.speed * 0.016;

                light.queue = vehicles.filter(v => {
                    if (v.direction !== dir) return false;
                    const centerX = canvas.width / 2;
                    const centerY = canvas.height / 2;
                    const stopDistance = 130;
                    
                    switch(dir) {
                        case 'north': return v.position.y - centerY > 0 && v.position.y - centerY < stopDistance && v.stopped;
                        case 'south': return centerY - v.position.y > 0 && centerY - v.position.y < stopDistance && v.stopped;
                        case 'east': return centerX - v.position.x > 0 && centerX - v.position.x < stopDistance && v.stopped;
                        case 'west': return v.position.x - centerX > 0 && v.position.x - centerX < stopDistance && v.stopped;
                    }
                    return false;
                });

                if (light.timer <= 0) {
                    if (light.state === 'green') {
                        light.state = 'yellow';
                        light.timer = 2;
                    } else if (light.state === 'yellow') {
                        light.state = 'red';
                        light.timer = config.greenTime;
                        switchLights(dir);
                    }
                }
            });

            if (config.mode === 'ai') {
                Object.keys(trafficLights).forEach(dir => {
                    const light = trafficLights[dir];
                    if (light.queue.length > 5 && light.state === 'red') {
                        light.timer = Math.max(1, light.timer - 0.05);
                    }
                });
            }

            updateLightIndicators();
        }

        function switchLights(currentDir) {
            if (currentDir === 'north' || currentDir === 'south') {
                trafficLights.east.state = 'green';
                trafficLights.east.timer = config.greenTime;
                trafficLights.west.state = 'green';
                trafficLights.west.timer = config.greenTime;
            } else {
                trafficLights.north.state = 'green';
                trafficLights.north.timer = config.greenTime;
                trafficLights.south.state = 'green';
                trafficLights.south.timer = config.greenTime;
            }
        }

        function updateLightIndicators() {
            ['north', 'south', 'east', 'west'].forEach(dir => {
                const dirCap = dir.charAt(0).toUpperCase() + dir.slice(1);
                const indicator = document.getElementById(`light${dirCap}`);
                indicator.className = `light-indicator light-${trafficLights[dir].state}`;
                if (trafficLights[dir].state === 'green') {
                    indicator.classList.add('active');
                }
            });
        }

        function spawnVehicle() {
            if (Math.random() < config.density / 100 * 0.015) {
                const directions = ['north', 'south', 'east', 'west'];
                const direction = directions[Math.floor(Math.random() * directions.length)];
                vehicles.push(new Vehicle(direction));
            }
        }

        function updateStats() {
            stats.totalVehicles = vehicles.length;
            
            let totalWait = 0;
            vehicles.forEach(v => totalWait += v.waitTime);
            stats.avgWaitTime = vehicles.length > 0 ? (totalWait / vehicles.length / 60).toFixed(1) : 0;

            const maxQueue = Math.max(...Object.values(trafficLights).map(l => l.queue.length));
            stats.congestion = maxQueue;
            
            stats.efficiency = Math.max(0, 100 - (stats.avgWaitTime * 10) - (maxQueue * 5)).toFixed(0);

            document.getElementById('vehicleCount').textContent = stats.totalVehicles;
            document.getElementById('avgWaitTime').textContent = stats.avgWaitTime + 's';
            document.getElementById('efficiency').textContent = stats.efficiency + '%';
            document.getElementById('congestionCount').textContent = stats.congestion;
        }

        function animate() {
            if (!config.isRunning) return;

            ctx.clearRect(0, 0, canvas.width, canvas.height);
            drawRoad();
            drawTrafficLights();
            spawnVehicle();

            vehicles = vehicles.filter(v => {
                v.update();
                v.draw();
                return !v.isOffScreen();
            });

            updateTrafficLights();
            updateStats();
            requestAnimationFrame(animate);
        }

        document.getElementById('densitySlider').addEventListener('input', (e) => {
            config.density = parseInt(e.target.value);
            document.getElementById('densityValue').textContent = config.density;
        });

        document.getElementById('speedSlider').addEventListener('input', (e) => {
            config.speed = parseFloat(e.target.value);
            document.getElementById('speedValue').textContent = config.speed;
        });

        document.getElementById('greenTimeSlider').addEventListener('input', (e) => {
            config.greenTime = parseInt(e.target.value);
            document.getElementById('greenTimeValue').textContent = config.greenTime;
        });

        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                config.mode = btn.dataset.mode;
            });
        });

        document.getElementById('startBtn').addEventListener('click', () => {
            config.isRunning = true;
            animate();
        });

        document.getElementById('stopBtn').addEventListener('click', () => {
            config.isRunning = false;
        });

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.info-card, .feature-item').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'all 0.6s ease-out';
            observer.observe(el);
        });

        const scrollProgress = document.createElement('div');
        scrollProgress.style.cssText = 'position:fixed;top:0;left:0;height:3px;background:linear-gradient(90deg,var(--primary),var(--accent));z-index:9999;transition:width 0.1s';
        document.body.appendChild(scrollProgress);

        window.addEventListener('scroll', () => {
            const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrolled = (window.pageYOffset / scrollHeight) * 100;
            scrollProgress.style.width = scrolled + '%';
        });

        drawRoad();
        drawTrafficLights();

        setTimeout(() => {
            config.isRunning = true;
            animate();}, 500);

        console.log('🚦 Système de trafic intelligent initialisé avec succès!');