// GAME STATE

const gameState = {
    selectedSport: null,
    selectedTeam: null,
    selectedIntensity: null,
    currentRoast: null,
    sizzleSoundUrl: 'https://cdn.pixabay.com/audio/2022/03/10/audio_ed9aa98b92.mp3',
};

// DOM ELEMENTS

// Screens
const sportSelector = document.getElementById('sportSelector');
const teamSelectionMethod = document.getElementById('teamSelectionMethod');
const geoLoading = document.getElementById('geoLoading');
const teamBrowser = document.getElementById('teamBrowser');
const intensitySelector = document.getElementById('intensitySelector');
const roastDisplay = document.getElementById('roastDisplay');

const allScreens = [sportSelector, teamSelectionMethod, geoLoading, teamBrowser, intensitySelector, roastDisplay];

// Buttons
const sportBtns = document.querySelectorAll('.sport-btn');
const geoBtn = document.getElementById('geoBtn');
const browseBtn = document.getElementById('browseBtn');
const backFromMethod = document.getElementById('backFromMethod');
const backFromGeo = document.getElementById('backFromGeo');
const backFromBrowse = document.getElementById('backFromBrowse');
const backFromIntensity = document.getElementById('backFromIntensity');
const intensityBtns = document.querySelectorAll('.intensity-btn');
const copyBtn = document.getElementById('copyBtn');
const newRoastBtn = document.getElementById('newRoastBtn');
const roastAnotherBtn = document.getElementById('roastAnotherBtn');

// Displays & Other
const teamNamePreview = document.getElementById('teamNamePreview');
const teamNameDisplay = document.getElementById('teamNameDisplay');
const sportDisplay = document.getElementById('sportDisplay');
const roastContent = document.getElementById('roastContent');
const copyFeedback = document.getElementById('copyFeedback');
const teamBrowserTitle = document.getElementById('teamBrowserTitle');
const teamGrid = document.getElementById('teamGrid');
const sizzleSound = document.getElementById('sizzleSound');
const loadingOverlay = document.getElementById('loadingOverlay');

// TEAM DATA

const teamsData = {
    NHL: [
        { name: 'Anaheim Ducks', city: 'Anaheim' },
        { name: 'Arizona Coyotes', city: 'Glendale' },
        { name: 'Boston Bruins', city: 'Boston' },
        { name: 'Buffalo Sabres', city: 'Buffalo' },
        { name: 'Calgary Flames', city: 'Calgary' },
        { name: 'Carolina Hurricanes', city: 'Raleigh' },
        { name: 'Chicago Blackhawks', city: 'Chicago' },
        { name: 'Colorado Avalanche', city: 'Denver' },
        { name: 'Columbus Blue Jackets', city: 'Columbus' },
        { name: 'Dallas Stars', city: 'Dallas' },
        { name: 'Detroit Red Wings', city: 'Detroit' },
        { name: 'Edmonton Oilers', city: 'Edmonton' },
        { name: 'Florida Panthers', city: 'Miami' },
        { name: 'Los Angeles Kings', city: 'Los Angeles' },
        { name: 'Minnesota Wild', city: 'Saint Paul' },
        { name: 'Montreal Canadiens', city: 'Montreal' },
        { name: 'Nashville Predators', city: 'Nashville' },
        { name: 'New Jersey Devils', city: 'Newark' },
        { name: 'New York Islanders', city: 'Elmont' },
        { name: 'New York Rangers', city: 'New York' },
        { name: 'Ottawa Senators', city: 'Ottawa' },
        { name: 'Philadelphia Flyers', city: 'Philadelphia' },
        { name: 'Pittsburgh Penguins', city: 'Pittsburgh' },
        { name: 'San Jose Sharks', city: 'San Jose' },
        { name: 'Seattle Kraken', city: 'Seattle' },
        { name: 'St. Louis Blues', city: 'Saint Louis' },
        { name: 'Tampa Bay Lightning', city: 'Tampa' },
        { name: 'Toronto Maple Leafs', city: 'Toronto' },
        { name: 'Vancouver Canucks', city: 'Vancouver' },
        { name: 'Vegas Golden Knights', city: 'Las Vegas' },
        { name: 'Washington Capitals', city: 'Washington' },
        { name: 'Winnipeg Jets', city: 'Winnipeg' },
    ],
    MLB: [
        { name: 'Arizona Diamondbacks', city: 'Phoenix' },
        { name: 'Atlanta Braves', city: 'Atlanta' },
        { name: 'Baltimore Orioles', city: 'Baltimore' },
        { name: 'Boston Red Sox', city: 'Boston' },
        { name: 'Chicago Cubs', city: 'Chicago' },
        { name: 'Chicago White Sox', city: 'Chicago' },
        { name: 'Cincinnati Reds', city: 'Cincinnati' },
        { name: 'Cleveland Guardians', city: 'Cleveland' },
        { name: 'Colorado Rockies', city: 'Denver' },
        { name: 'Detroit Tigers', city: 'Detroit' },
        { name: 'Houston Astros', city: 'Houston' },
        { name: 'Kansas City Royals', city: 'Kansas City' },
        { name: 'Los Angeles Angels', city: 'Los Angeles' },
        { name: 'Los Angeles Dodgers', city: 'Los Angeles' },
        { name: 'Miami Marlins', city: 'Miami' },
        { name: 'Milwaukee Brewers', city: 'Milwaukee' },
        { name: 'Minnesota Twins', city: 'Minneapolis' },
        { name: 'New York Mets', city: 'New York' },
        { name: 'New York Yankees', city: 'New York' },
        { name: 'Oakland Athletics', city: 'Oakland' },
        { name: 'Philadelphia Phillies', city: 'Philadelphia' },
        { name: 'Pittsburgh Pirates', city: 'Pittsburgh' },
        { name: 'San Diego Padres', city: 'San Diego' },
        { name: 'San Francisco Giants', city: 'San Francisco' },
        { name: 'Seattle Mariners', city: 'Seattle' },
        { name: 'St. Louis Cardinals', city: 'Saint Louis' },
        { name: 'Tampa Bay Rays', city: 'Tampa' },
        { name: 'Texas Rangers', city: 'Arlington' },
        { name: 'Toronto Blue Jays', city: 'Toronto' },
        { name: 'Washington Nationals', city: 'Washington' },
    ],
    NBA: [
        { name: 'Atlanta Hawks', city: 'Atlanta' },
        { name: 'Boston Celtics', city: 'Boston' },
        { name: 'Brooklyn Nets', city: 'Brooklyn' },
        { name: 'Charlotte Hornets', city: 'Charlotte' },
        { name: 'Chicago Bulls', city: 'Chicago' },
        { name: 'Cleveland Cavaliers', city: 'Cleveland' },
        { name: 'Dallas Mavericks', city: 'Dallas' },
        { name: 'Denver Nuggets', city: 'Denver' },
        { name: 'Detroit Pistons', city: 'Detroit' },
        { name: 'Golden State Warriors', city: 'San Francisco' },
        { name: 'Houston Rockets', city: 'Houston' },
        { name: 'Los Angeles Clippers', city: 'Los Angeles' },
        { name: 'Los Angeles Lakers', city: 'Los Angeles' },
        { name: 'Memphis Grizzlies', city: 'Memphis' },
        { name: 'Miami Heat', city: 'Miami' },
        { name: 'Milwaukee Bucks', city: 'Milwaukee' },
        { name: 'Minnesota Timberwolves', city: 'Minneapolis' },
        { name: 'New Orleans Pelicans', city: 'New Orleans' },
        { name: 'New York Knicks', city: 'New York' },
        { name: 'Oklahoma City Thunder', city: 'Oklahoma City' },
        { name: 'Orlando Magic', city: 'Orlando' },
        { name: 'Philadelphia 76ers', city: 'Philadelphia' },
        { name: 'Phoenix Suns', city: 'Phoenix' },
        { name: 'Portland Trail Blazers', city: 'Portland' },
        { name: 'Sacramento Kings', city: 'Sacramento' },
        { name: 'San Antonio Spurs', city: 'San Antonio' },
        { name: 'Toronto Raptors', city: 'Toronto' },
        { name: 'Utah Jazz', city: 'Salt Lake City' },
        { name: 'Washington Wizards', city: 'Washington' },
    ],
    NFL: [
        { name: 'Arizona Cardinals', city: 'Glendale' },
        { name: 'Atlanta Falcons', city: 'Atlanta' },
        { name: 'Baltimore Ravens', city: 'Baltimore' },
        { name: 'Buffalo Bills', city: 'Orchard Park' },
        { name: 'Carolina Panthers', city: 'Charlotte' },
        { name: 'Chicago Bears', city: 'Chicago' },
        { name: 'Cincinnati Bengals', city: 'Cincinnati' },
        { name: 'Cleveland Browns', city: 'Cleveland' },
        { name: 'Dallas Cowboys', city: 'Arlington' },
        { name: 'Denver Broncos', city: 'Denver' },
        { name: 'Detroit Lions', city: 'Detroit' },
        { name: 'Green Bay Packers', city: 'Green Bay' },
        { name: 'Houston Texans', city: 'Houston' },
        { name: 'Indianapolis Colts', city: 'Indianapolis' },
        { name: 'Jacksonville Jaguars', city: 'Jacksonville' },
        { name: 'Kansas City Chiefs', city: 'Kansas City' },
        { name: 'Las Vegas Raiders', city: 'Las Vegas' },
        { name: 'Los Angeles Chargers', city: 'Inglewood' },
        { name: 'Los Angeles Rams', city: 'Inglewood' },
        { name: 'Miami Dolphins', city: 'Miami Gardens' },
        { name: 'Minnesota Vikings', city: 'Minneapolis' },
        { name: 'New England Patriots', city: 'Foxborough' },
        { name: 'New Orleans Saints', city: 'New Orleans' },
        { name: 'New York Giants', city: 'East Rutherford' },
        { name: 'New York Jets', city: 'East Rutherford' },
        { name: 'Philadelphia Eagles', city: 'Philadelphia' },
        { name: 'Pittsburgh Steelers', city: 'Pittsburgh' },
        { name: 'San Francisco 49ers', city: 'Santa Clara' },
        { name: 'Seattle Seahawks', city: 'Seattle' },
        { name: 'Tampa Bay Buccaneers', city: 'Tampa' },
        { name: 'Tennessee Titans', city: 'Nashville' },
        { name: 'Washington Commanders', city: 'Landover' },
    ],
};

// SCREEN NAVIGATION

function hideAllScreens() {
    allScreens.forEach(screen => {
        screen.classList.remove('active');
    });
}

function showScreen(screenToShow) {
    hideAllScreens();
    screenToShow.classList.add('active');
    window.scrollTo(0, 0);
}

// SPORT SELECTION

sportBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const sport = btn.dataset.sport;
        gameState.selectedSport = sport;
        
        // Update UI
        sportBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Navigate
        setTimeout(() => showScreen(teamSelectionMethod), 300);
    });
});

// TEAM SELECTION METHOD

geoBtn.addEventListener('click', () => {
    showScreen(geoLoading);
    findClosestTeam();
});

browseBtn.addEventListener('click', () => {
    renderTeamGrid();
    showScreen(teamBrowser);
});

backFromMethod.addEventListener('click', () => {
    gameState.selectedSport = null;
    sportBtns.forEach(b => b.classList.remove('active'));
    showScreen(sportSelector);
});

// GEOLOCATION & CLOSEST TEAM

async function findClosestTeam() {
    try {
        // Get user's geolocation
        const position = await getGeolocation();
        const userCity = await getCityFromCoordinates(position.coords.latitude, position.coords.longitude);
        
        // Find closest team using AI
        const closestTeam = await getClosestTeamViaAI(gameState.selectedSport, userCity);
        
        if (closestTeam) {
            selectTeam(closestTeam);
            showScreen(intensitySelector);
        } else {
            // Handle case where AI couldn't find a team
            throw new Error("Could not determine closest team.");
        }
    } catch (error) {
        console.error('Geolocation or team finding error:', error);
        alert('Could not automatically find your location or a nearby team. Please try browsing teams instead.');
        showScreen(teamSelectionMethod);
    }
}

function getGeolocation() {
    return new Promise((resolve, reject) => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    console.log('Geolocation successful:', position);
                    resolve(position);
                },
                (error) => {
                    console.error('Permission denied or unavailable:', error.message);
                    reject(new Error(`Geolocation error: ${error.message}`));
                },
                {
                    enableHighAccuracy: false,
                    timeout: 10000,
                    maximumAge: 0
                }
            );
        } else {
            reject(new Error('Geolocation not supported by this browser'));
        }
    });
}

/**
 * Convert latitude/longitude to city name using reverse geocoding API
 * Returns the formatted address from the API
 */
async function getCityFromCoordinates(lat, lon) {
    try {
        const response = await fetch(`https://cse2004.com/api/geocode?latlng=${lat},${lon}`);
        if (!response.ok) {
            throw new Error(`Geocode API request failed with status ${response.status}`);
        }
        const data = await response.json();
        
        if (data.results && data.results[0]) {
            const formattedAddress = data.results[0].formatted_address;
            console.log('Formatted address:', formattedAddress);
            return formattedAddress;
        } else {
            throw new Error('No address found in geocode API response');
        }
    } catch (error) {
        console.error('Error converting coordinates to address:', error);
        throw error; // Re-throw to be caught by findClosestTeam
    }
}

/**
 * Find the closest team using Groq API
 * Takes sport and user's city, returns the closest team object from teamsData
 */
async function getClosestTeamViaAI(sport, userCity) {
    const groqApiKey = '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';
    const prompt = `A user is in ${userCity}. Which ${sport} team is geographically closest to them? Respond with ONLY the exact official team name, nothing else.`;

    try {
        const response = await fetch(
            'https://api.groq.com/openai/v1/chat/completions',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${groqApiKey}`
                },
                body: JSON.stringify({
                    model: 'llama-3.1-8b-instant',
                    messages: [{ role: 'user', content: prompt }],
                    temperature: 0.7,
                    max_tokens: 100
                })
            }
        );

        console.log('Closest team API response status:', response.status);
        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`API returned ${response.status}: ${errorText}`);
        }
        
        const data = await response.json();
        console.log('Closest team API response data:', data);
        
        const teamName = data.choices[0].message.content.trim();
        console.log('AI responded with team:', teamName);

        // Find matching team from teamsData
        const teams = teamsData[sport];
        const matchedTeam = teams.find(team => 
            team.name.toLowerCase() === teamName.toLowerCase()
        );

        if (matchedTeam) {
            console.log(`Found closest team: ${matchedTeam.name}`);
            return matchedTeam;
        } else {
            console.warn(`Team "${teamName}" not found in database, returning first team as fallback.`);
            return teams ? teams[0] : null;
        }
    } catch (error) {
        console.error('Error finding closest team via AI:', error);
        // Fallback in case of network error or other issues
        const teams = teamsData[sport];
        return teams ? teams[0] : null;
    }
}

backFromGeo.addEventListener('click', () => {
    showScreen(teamSelectionMethod);
});

// TEAM BROWSING & SELECTION

function renderTeamGrid() {
    const teams = teamsData[gameState.selectedSport];
    teamGrid.innerHTML = '';
    teamBrowserTitle.textContent = `Select Your ${gameState.selectedSport} Team`;
    
    teams.forEach(team => {
        const card = document.createElement('div');
        card.className = 'team-card';
        card.innerHTML = `
            <h3>${team.name}</h3>
            <p class="team-city">${team.city}</p>
        `;
        card.addEventListener('click', () => {
            selectTeam(team);
            showScreen(intensitySelector);
        });
        teamGrid.appendChild(card);
    });
}

function selectTeam(team) {
    gameState.selectedTeam = team;
    teamNamePreview.textContent = team.name;
}

backFromBrowse.addEventListener('click', () => {
    showScreen(teamSelectionMethod);
});

// ROAST LEVEL SELECTION

intensityBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const intensity = btn.dataset.intensity;
        gameState.selectedIntensity = intensity;
        
        // Update UI
        intensityBtns.forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        
        // Generate roast after brief delay
        setTimeout(() => generateAndDisplayRoast(), 300);
    });
});

backFromIntensity.addEventListener('click', () => {
    gameState.selectedIntensity = null;
    intensityBtns.forEach(b => b.classList.remove('selected'));
    showScreen(teamBrowser);
});

// ROAST GENERATION

async function generateAndDisplayRoast() {
    showScreen(roastDisplay);
    showLoadingOverlay(true);
    
    try {
        const roast = await generateRoastViaAI(
            gameState.selectedSport,
            gameState.selectedTeam,
            gameState.selectedIntensity
        );
        
        gameState.currentRoast = roast;
        displayRoast(roast);
        playSizzleSound();
    } catch (error) {
        console.error('Roast generation error:', error);
        roastContent.textContent = 'Error generating roast. Please try again.';
    } finally {
        showLoadingOverlay(false);
    }
}

/**
 * Generate an AI-powered roast using Groq API
 * Intensity levels: mild (gentle), medium (moderate), savage (harsh)
 */
async function generateRoastViaAI(sport, team, intensity) {
    const groqApiKey = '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';
    
    // Build intensity-based prompt
    let intensityGuide = '';
    if (intensity === 'mild') {
        intensityGuide = 'Make it lighthearted and gentle, more of a playful jab than serious criticism.';
    } else if (intensity === 'medium') {
        intensityGuide = 'Make it moderately funny with some real criticism, but still keep it entertaining.';
    } else if (intensity === 'savage') {
        intensityGuide = 'Make it harsh, brutal, and hilarious. Go all out with the roasting. This is the most aggressive level.';
    }

    const prompt = `Generate a ${intensity} roast for the ${team.name} (${sport} team). ${intensityGuide} Keep it under 2 sentences. Make it funny and about their performance, history, or reputation.`;

    try {
        const response = await fetch(
            'https://api.groq.com/openai/v1/chat/completions',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${groqApiKey}`
                },
                body: JSON.stringify({
                    model: 'llama-3.1-8b-instant',
                    messages: [{ role: 'user', content: prompt }],
                    temperature: 0.9,
                    max_tokens: 300
                })
            }
        );

        console.log('Roast API response status:', response.status);
        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`API returned ${response.status}: ${errorText}`);
        }
        
        const data = await response.json();
        console.log('Roast API response data:', data);
        
        const roast = data.choices[0].message.content;
        
        console.log(`Generated ${intensity} roast for ${team.name}`);
        return roast;
    } catch (error) {
        console.error('Error generating roast via AI:', error);
        // Fallback: Return a generic roast
        return `The ${team.name} are the definition of "we'll get 'em next year."`;
    }
}

function displayRoast(roast) {
    teamNameDisplay.textContent = gameState.selectedTeam.name;
    sportDisplay.textContent = gameState.selectedSport;
    roastContent.textContent = roast;
}

// COPY TO CLIPBOARD

copyBtn.addEventListener('click', async () => {
    if (!gameState.currentRoast) return;
    
    try {
        await navigator.clipboard.writeText(gameState.currentRoast);
        
        // Show feedback
        copyFeedback.textContent = '✓ Copied!';
        copyFeedback.classList.add('success');
        
        // Reset feedback after 2 seconds
        setTimeout(() => {
            copyFeedback.textContent = '';
            copyFeedback.classList.remove('success');
        }, 2000);
    } catch (error) {
        console.error('Copy error:', error);
        copyFeedback.textContent = '✗ Copy failed';
    }
});

// AUDIO PLAYBACK

function playSizzleSound() {
    if (sizzleSound.src && gameState.sizzleSoundUrl) {
        sizzleSound.play().catch(error => {
            console.warn('Could not play sizzle sound:', error);
        });
    }
}

// LOADING OVERLAY

function showLoadingOverlay(show) {
    if (show) {
        loadingOverlay.classList.remove('hidden');
    } else {
        loadingOverlay.classList.add('hidden');
    }
}

// ROAST ACTIONS

newRoastBtn.addEventListener('click', () => {
    gameState.selectedIntensity = null;
    intensityBtns.forEach(b => b.classList.remove('selected'));
    showScreen(intensitySelector);
});

roastAnotherBtn.addEventListener('click', () => {
    gameState.selectedTeam = null;
    gameState.selectedIntensity = null;
    gameState.currentRoast = null;
    intensityBtns.forEach(b => b.classList.remove('selected'));
    renderTeamGrid();
    showScreen(teamBrowser);
});

// INITIALIZATION

document.addEventListener('DOMContentLoaded', () => {
    console.log('Team Roaster initialized');
});
