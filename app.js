// Application data
const criteriosMatrizEstrella = [
    {
        nombre: "Viabilidad",
        descripcion: "¿Qué tan posible es realizar esta idea con los recursos actuales?",
        escala: {
            "1": "Muy difícil - Requiere recursos que no tenemos",
            "2": "Difícil - Necesitamos recursos adicionales significativos", 
            "3": "Moderado - Algunos recursos adicionales necesarios",
            "4": "Factible - Recursos mayormente disponibles",
            "5": "Muy factible - Tenemos todo lo necesario"
        }
    },
    {
        nombre: "Capacidades",
        descripcion: "¿Tenemos el conocimiento y habilidades para ejecutar esta idea?",
        escala: {
            "1": "Sin conocimiento - Necesitamos aprender todo",
            "2": "Conocimiento básico - Mucha capacitación requerida",
            "3": "Conocimiento moderado - Alguna capacitación necesaria", 
            "4": "Buen conocimiento - Capacitación mínima",
            "5": "Expertos - Dominamos completamente el área"
        }
    },
    {
        nombre: "Competencia", 
        descripcion: "¿Cómo está la competencia en este mercado?",
        escala: {
            "1": "Mercado saturado - Muchos competidores fuertes",
            "2": "Alta competencia - Competidores establecidos",
            "3": "Competencia moderada - Algunos competidores",
            "4": "Poca competencia - Pocos competidores",
            "5": "Sin competencia - Mercado virgen o nicho único"
        }
    },
    {
        nombre: "Sector",
        descripcion: "¿Cómo está el sector/industria para esta oportunidad?",
        escala: {
            "1": "Sector en declive - Tendencia negativa",
            "2": "Sector estable - Sin crecimiento",
            "3": "Sector con crecimiento moderado",
            "4": "Sector en crecimiento - Buenas tendencias",
            "5": "Sector en auge - Crecimiento acelerado"
        }
    },
    {
        nombre: "Pasión",
        descripcion: "¿Qué tanto te motiva trabajar en esta idea?",
        escala: {
            "1": "Poca motivación - Solo por dinero",
            "2": "Motivación baja - No me emociona mucho",
            "3": "Motivación moderada - Me parece interesante",
            "4": "Alta motivación - Me gusta la idea",
            "5": "Apasionado - Es mi sueño hacerlo"
        }
    }
];

const elementosCanvas = [
    {
        nombre: "Propuesta de Valor",
        pregunta: "¿Qué problema específico resuelves y cómo?",
        placeholder: "Ej: Ahorramos tiempo a las empresas automatizando su facturación..."
    },
    {
        nombre: "Segmento de Cliente", 
        pregunta: "¿Quiénes son exactamente tus clientes ideales?",
        placeholder: "Ej: Pequeñas empresas de servicios con 5-50 empleados..."
    },
    {
        nombre: "Fuente de Ingresos",
        pregunta: "¿Cómo exactamente ganarás dinero con esta idea?",
        placeholder: "Ej: Suscripción mensual de $50 por empresa..."
    },
    {
        nombre: "Recursos Clave",
        pregunta: "¿Qué recursos son indispensables para que funcione?",
        placeholder: "Ej: Software, equipo especializado, local, personal..."
    }
];

const recomendaciones = {
    excelente: {
        rango: [4.0, 5.0],
        titulo: "¡Excelente Oportunidad!",
        descripcion: "Esta idea tiene muy buen potencial. Te recomendamos proceder con el desarrollo.",
        proximosPasos: ["Desarrollar un plan de implementación detallado", "Crear un MVP o prototipo", "Validar con clientes potenciales", "Buscar financiamiento si es necesario"]
    },
    buena: {
        rango: [3.0, 3.9],
        titulo: "Buena Oportunidad",
        descripcion: "Esta idea tiene potencial, pero necesita algunas mejoras antes de proceder.",
        proximosPasos: ["Trabajar en las áreas de menor puntuación", "Buscar socios o recursos para fortalecer debilidades", "Hacer más investigación de mercado", "Considerar pivotar algunos aspectos"]
    },
    regular: {
        rango: [2.0, 2.9],
        titulo: "Oportunidad que Requiere Trabajo",
        descripcion: "Esta idea necesita trabajo significativo antes de ser viable.",
        proximosPasos: ["Revisar a fondo cada criterio de baja puntuación", "Considerar si vale la pena la inversión necesaria", "Buscar alternativas o mejoras sustanciales", "Quizás explorar otras oportunidades"]
    },
    baja: {
        rango: [1.0, 1.9],
        titulo: "Oportunidad de Alto Riesgo",
        descripcion: "Esta idea presenta muchos desafíos. Considera si realmente vale la pena el riesgo.",
        proximosPasos: ["Evaluar si los problemas son solucionables", "Considerar otras alternativas", "Si decides continuar, busca asesoría especializada", "Prepárate para inversión y riesgo altos"]
    }
};

// Application state
let evaluationData = {
    idea: {},
    starMatrix: {},
    canvas: {},
    financial: {}
};

// Navigation functions
function goToSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show target section
    document.getElementById(sectionId).classList.add('active');
    
    // Scroll to top
    window.scrollTo(0, 0);
}

function startEvaluation() {
    goToSection('idea-form');
}

// Initialize criteria evaluation
function initializeCriteria() {
    const container = document.getElementById('criteria-container');
    container.innerHTML = '';
    
    criteriosMatrizEstrella.forEach((criterio, index) => {
        const criteriaDiv = document.createElement('div');
        criteriaDiv.className = 'criteria-item';
        criteriaDiv.innerHTML = `
            <div class="criteria-header">
                <h3 class="criteria-name">${criterio.nombre}</h3>
                <p class="criteria-description">${criterio.descripcion}</p>
            </div>
            <div class="criteria-scale" data-criteria="${criterio.nombre}">
                ${Object.entries(criterio.escala).map(([value, description]) => `
                    <div class="scale-option" data-value="${value}" onclick="selectCriteriaValue('${criterio.nombre}', ${value})">
                        <div class="scale-value">${value}</div>
                        <div class="scale-description">${description}</div>
                    </div>
                `).join('')}
            </div>
        `;
        container.appendChild(criteriaDiv);
    });
}

function selectCriteriaValue(criteriaName, value) {
    // Update UI
    const scale = document.querySelector(`[data-criteria="${criteriaName}"]`);
    scale.querySelectorAll('.scale-option').forEach(option => {
        option.classList.remove('selected');
    });
    scale.querySelector(`[data-value="${value}"]`).classList.add('selected');
    
    // Update data
    evaluationData.starMatrix[criteriaName] = parseInt(value);
    
    // Update score
    updateCurrentScore();
    
    // Check if all criteria are selected
    if (Object.keys(evaluationData.starMatrix).length === criteriosMatrizEstrella.length) {
        document.getElementById('nextToCanvas').disabled = false;
    }
}

function updateCurrentScore() {
    const scores = Object.values(evaluationData.starMatrix);
    const average = scores.length > 0 ? scores.reduce((a, b) => a + b, 0) / scores.length : 0;
    document.getElementById('currentScore').textContent = average.toFixed(1);
}

// Initialize canvas elements
function initializeCanvas() {
    const container = document.getElementById('canvas-elements');
    container.innerHTML = '';
    
    elementosCanvas.forEach((elemento, index) => {
        const elementDiv = document.createElement('div');
        elementDiv.className = 'canvas-element';
        elementDiv.innerHTML = `
            <h3>${elemento.nombre}</h3>
            <div class="form-group">
                <label class="form-label">${elemento.pregunta}</label>
                <textarea 
                    id="canvas-${index}" 
                    class="form-control" 
                    placeholder="${elemento.placeholder}"
                    data-element="${elemento.nombre}"
                ></textarea>
            </div>
        `;
        container.appendChild(elementDiv);
    });
}

// Financial calculations
function calculateFinancials() {
    const initialInvestment = parseFloat(document.getElementById('initialInvestment').value) || 0;
    const monthlyRevenue = parseFloat(document.getElementById('monthlyRevenue').value) || 0;
    const monthlyCosts = parseFloat(document.getElementById('monthlyCosts').value) || 0;
    
    const monthlyProfit = monthlyRevenue - monthlyCosts;
    const breakEvenMonths = initialInvestment > 0 && monthlyProfit > 0 ? 
        Math.ceil(initialInvestment / monthlyProfit) : 0;
    const annualROI = initialInvestment > 0 ? ((monthlyProfit * 12) / initialInvestment) * 100 : 0;
    
    return {
        initialInvestment,
        monthlyRevenue,
        monthlyCosts,
        monthlyProfit,
        breakEvenMonths,
        annualROI
    };
}

function updateFinancialResults() {
    const results = calculateFinancials();
    const container = document.getElementById('financialResults');
    
    container.innerHTML = `
        <h3>Resultados Financieros</h3>
        <div class="financial-metric">
            <span class="metric-label">Ganancia Mensual:</span>
            <span class="metric-value ${results.monthlyProfit >= 0 ? 'positive' : 'negative'}">
                $${results.monthlyProfit.toLocaleString()}
            </span>
        </div>
        <div class="financial-metric">
            <span class="metric-label">Punto de Equilibrio:</span>
            <span class="metric-value">
                ${results.breakEvenMonths > 0 ? `${results.breakEvenMonths} meses` : 'No calculable'}
            </span>
        </div>
        <div class="financial-metric">
            <span class="metric-label">ROI Anual:</span>
            <span class="metric-value ${results.annualROI >= 0 ? 'positive' : 'negative'}">
                ${results.annualROI.toFixed(1)}%
            </span>
        </div>
    `;
}

// Generate results
function generateResults() {
    const starScore = Object.values(evaluationData.starMatrix).reduce((a, b) => a + b, 0) / 
                      Object.values(evaluationData.starMatrix).length;
    
    let recommendation;
    let scoreClass;
    
    if (starScore >= 4.0) {
        recommendation = recomendaciones.excelente;
        scoreClass = 'excellent';
    } else if (starScore >= 3.0) {
        recommendation = recomendaciones.buena;
        scoreClass = 'good';
    } else if (starScore >= 2.0) {
        recommendation = recomendaciones.regular;
        scoreClass = 'regular';
    } else {
        recommendation = recomendaciones.baja;
        scoreClass = 'low';
    }
    
    // Use stored financial data instead of recalculating
    const financials = evaluationData.financial;
    
    const resultsContainer = document.getElementById('results-content');
    resultsContainer.innerHTML = `
        <div class="results-header">
            <h1>${evaluationData.idea.name}</h1>
            <div class="results-score ${scoreClass}">${starScore.toFixed(1)}/5.0</div>
        </div>
        
        <div class="results-recommendation">
            <h2 class="recommendation-title">${recommendation.titulo}</h2>
            <p class="recommendation-description">${recommendation.descripcion}</p>
            
            <div class="next-steps">
                <h4>Próximos Pasos Recomendados:</h4>
                <ul>
                    ${recommendation.proximosPasos.map(paso => `<li>${paso}</li>`).join('')}
                </ul>
            </div>
        </div>
        
        <div class="card">
            <div class="card__body">
                <h3>Resumen de Evaluación</h3>
                <div class="evaluation-summary">
                    <h4>Puntuación por Criterios:</h4>
                    ${Object.entries(evaluationData.starMatrix).map(([criterio, puntuacion]) => `
                        <div class="financial-metric">
                            <span class="metric-label">${criterio}:</span>
                            <span class="metric-value">${puntuacion}/5</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
        
        <div class="card">
            <div class="card__body">
                <h3>Modelo de Negocio</h3>
                ${Object.entries(evaluationData.canvas).map(([elemento, descripcion]) => `
                    <div style="margin-bottom: 16px;">
                        <strong>${elemento}:</strong>
                        <p style="margin: 4px 0 0 0; color: var(--color-text-secondary);">${descripcion}</p>
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div class="card">
            <div class="card__body">
                <h3>Análisis Financiero</h3>
                <div class="financial-metric">
                    <span class="metric-label">Inversión Inicial:</span>
                    <span class="metric-value">$${financials.initialInvestment.toLocaleString()}</span>
                </div>
                <div class="financial-metric">
                    <span class="metric-label">Ingresos Mensuales:</span>
                    <span class="metric-value">$${financials.monthlyRevenue.toLocaleString()}</span>
                </div>
                <div class="financial-metric">
                    <span class="metric-label">Costos Mensuales:</span>
                    <span class="metric-value">$${financials.monthlyCosts.toLocaleString()}</span>
                </div>
                <div class="financial-metric">
                    <span class="metric-label">Ganancia Mensual:</span>
                    <span class="metric-value ${financials.monthlyProfit >= 0 ? 'positive' : 'negative'}">
                        $${financials.monthlyProfit.toLocaleString()}
                    </span>
                </div>
                <div class="financial-metric">
                    <span class="metric-label">Punto de Equilibrio:</span>
                    <span class="metric-value">
                        ${financials.breakEvenMonths > 0 ? `${financials.breakEvenMonths} meses` : 'No calculable'}
                    </span>
                </div>
                <div class="financial-metric">
                    <span class="metric-label">ROI Anual:</span>
                    <span class="metric-value ${financials.annualROI >= 0 ? 'positive' : 'negative'}">
                        ${financials.annualROI.toFixed(1)}%
                    </span>
                </div>
            </div>
        </div>
    `;
}

// Download report functionality
function downloadReport() {
    const content = document.getElementById('results-content').innerHTML;
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Reporte de Evaluación - ${evaluationData.idea.name}</title>
            <style>
                body { 
                    font-family: Arial, sans-serif; 
                    padding: 20px; 
                    color: #333; 
                    line-height: 1.6;
                }
                .card { 
                    border: 1px solid #ddd; 
                    border-radius: 8px; 
                    margin: 20px 0; 
                    padding: 20px; 
                    background: #f9f9f9;
                }
                .results-header { text-align: center; margin-bottom: 30px; }
                .results-score { font-size: 36px; font-weight: bold; margin: 10px 0; }
                .results-score.excellent { color: #22c55e; }
                .results-score.good { color: #3b82f6; }
                .results-score.regular { color: #f59e0b; }
                .results-score.low { color: #ef4444; }
                .financial-metric { 
                    display: flex; 
                    justify-content: space-between; 
                    padding: 8px 0; 
                    border-bottom: 1px solid #eee; 
                }
                .metric-value.positive { color: #22c55e; }
                .metric-value.negative { color: #ef4444; }
                ul { padding-left: 20px; }
                li { margin-bottom: 8px; }
                h1, h2, h3, h4 { color: #1f2937; }
            </style>
        </head>
        <body>
            <div>
                <h1>Reporte de Evaluación de Idea Estratégica</h1>
                <p><strong>Fecha:</strong> ${new Date().toLocaleDateString('es-ES')}</p>
                <p><strong>Tipo de Idea:</strong> ${evaluationData.idea.type}</p>
                <p><strong>Descripción del Negocio:</strong> ${evaluationData.idea.businessDescription}</p>
                <hr>
                ${content}
            </div>
        </body>
        </html>
    `);
    printWindow.document.close();
    printWindow.print();
}

// Restart evaluation
function restartEvaluation() {
    if (confirm('¿Estás seguro de que quieres comenzar una nueva evaluación? Se perderán los datos actuales.')) {
        evaluationData = {
            idea: {},
            starMatrix: {},
            canvas: {},
            financial: {}
        };
        
        // Reset forms
        document.querySelectorAll('form').forEach(form => form.reset());
        
        // Reset UI
        document.getElementById('currentScore').textContent = '0.0';
        document.getElementById('nextToCanvas').disabled = true;
        document.getElementById('financialResults').innerHTML = '';
        
        // Reset criteria selections
        document.querySelectorAll('.scale-option').forEach(option => {
            option.classList.remove('selected');
        });
        
        // Go to home
        goToSection('home');
    }
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Initialize components
    initializeCriteria();
    initializeCanvas();
    
    // Idea form submission
    document.getElementById('ideaFormElement').addEventListener('submit', function(e) {
        e.preventDefault();
        
        evaluationData.idea = {
            name: document.getElementById('ideaName').value,
            businessDescription: document.getElementById('businessDescription').value,
            type: document.getElementById('ideaType').value
        };
        
        goToSection('star-matrix');
    });
    
    // Canvas form submission
    document.getElementById('canvasForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Collect canvas data
        evaluationData.canvas = {};
        elementosCanvas.forEach((elemento, index) => {
            const value = document.getElementById(`canvas-${index}`).value;
            evaluationData.canvas[elemento.nombre] = value;
        });
        
        goToSection('financial');
    });
    
    // Financial form submission
    document.getElementById('financialForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Store financial data in evaluationData before generating results
        evaluationData.financial = calculateFinancials();
        
        // Generate and show results
        generateResults();
        goToSection('results');
    });
    
    // Real-time financial calculations
    ['initialInvestment', 'monthlyRevenue', 'monthlyCosts'].forEach(id => {
        document.getElementById(id).addEventListener('input', updateFinancialResults);
    });
});

// Form validation
function validateForm(formId) {
    const form = document.getElementById(formId);
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            field.classList.add('error');
            isValid = false;
        } else {
            field.classList.remove('error');
        }
    });
    
    return isValid;
}