const weatherIcons = {
    sunny: `
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <radialGradient id="sunGradient" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" style="stop-color:#FFD700;stop-opacity:1" />
                    <stop offset="100%" style="stop-color:#FFA500;stop-opacity:1" />
                </radialGradient>
            </defs>
            <circle cx="100" cy="100" r="35" fill="url(#sunGradient)">
                <animate attributeName="r" values="35;38;35" dur="2s" repeatCount="indefinite"/>
            </circle>
            <g stroke="#FFD700" stroke-width="4" stroke-linecap="round">
                <line x1="100" y1="30" x2="100" y2="15">
                    <animateTransform attributeName="transform" type="rotate" from="0 100 100" to="360 100 100" dur="20s" repeatCount="indefinite"/>
                </line>
                <line x1="100" y1="170" x2="100" y2="185">
                    <animateTransform attributeName="transform" type="rotate" from="0 100 100" to="360 100 100" dur="20s" repeatCount="indefinite"/>
                </line>
                <line x1="30" y1="100" x2="15" y2="100">
                    <animateTransform attributeName="transform" type="rotate" from="0 100 100" to="360 100 100" dur="20s" repeatCount="indefinite"/>
                </line>
                <line x1="170" y1="100" x2="185" y2="100">
                    <animateTransform attributeName="transform" type="rotate" from="0 100 100" to="360 100 100" dur="20s" repeatCount="indefinite"/>
                </line>
                <line x1="45" y1="45" x2="35" y2="35">
                    <animateTransform attributeName="transform" type="rotate" from="0 100 100" to="360 100 100" dur="20s" repeatCount="indefinite"/>
                </line>
                <line x1="155" y1="155" x2="165" y2="165">
                    <animateTransform attributeName="transform" type="rotate" from="0 100 100" to="360 100 100" dur="20s" repeatCount="indefinite"/>
                </line>
                <line x1="155" y1="45" x2="165" y2="35">
                    <animateTransform attributeName="transform" type="rotate" from="0 100 100" to="360 100 100" dur="20s" repeatCount="indefinite"/>
                </line>
                <line x1="45" y1="155" x2="35" y2="165">
                    <animateTransform attributeName="transform" type="rotate" from="0 100 100" to="360 100 100" dur="20s" repeatCount="indefinite"/>
                </line>
            </g>
        </svg>
    `,
    cloudy: `
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="cloudGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style="stop-color:#E8E8E8;stop-opacity:1" />
                    <stop offset="100%" style="stop-color:#B8B8B8;stop-opacity:1" />
                </linearGradient>
            </defs>
            <ellipse cx="70" cy="100" rx="35" ry="30" fill="url(#cloudGradient)">
                <animate attributeName="cx" values="70;75;70" dur="3s" repeatCount="indefinite"/>
            </ellipse>
            <ellipse cx="100" cy="90" rx="40" ry="35" fill="url(#cloudGradient)">
                <animate attributeName="cy" values="90;88;90" dur="3s" repeatCount="indefinite"/>
            </ellipse>
            <ellipse cx="130" cy="100" rx="35" ry="30" fill="url(#cloudGradient)">
                <animate attributeName="cx" values="130;125;130" dur="3s" repeatCount="indefinite"/>
            </ellipse>
            <rect x="50" y="100" width="100" height="25" fill="url(#cloudGradient)"/>
        </svg>
    `,
    rainy: `
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="rainCloudGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style="stop-color:#5A6B7D;stop-opacity:1" />
                    <stop offset="100%" style="stop-color:#3A4B5D;stop-opacity:1" />
                </linearGradient>
            </defs>
            <ellipse cx="70" cy="80" rx="35" ry="30" fill="url(#rainCloudGradient)"/>
            <ellipse cx="100" cy="70" rx="40" ry="35" fill="url(#rainCloudGradient)"/>
            <ellipse cx="130" cy="80" rx="35" ry="30" fill="url(#rainCloudGradient)"/>
            <rect x="50" y="80" width="100" height="25" fill="url(#rainCloudGradient)"/>
            <g stroke="#4A9EFF" stroke-width="3" stroke-linecap="round">
                <line x1="70" y1="120" x2="65" y2="140">
                    <animate attributeName="y1" values="120;125;120" dur="0.5s" repeatCount="indefinite"/>
                    <animate attributeName="y2" values="140;145;140" dur="0.5s" repeatCount="indefinite"/>
                </line>
                <line x1="90" y1="115" x2="85" y2="135">
                    <animate attributeName="y1" values="115;120;115" dur="0.6s" repeatCount="indefinite"/>
                    <animate attributeName="y2" values="135;140;135" dur="0.6s" repeatCount="indefinite"/>
                </line>
                <line x1="110" y1="120" x2="105" y2="140">
                    <animate attributeName="y1" values="120;125;120" dur="0.55s" repeatCount="indefinite"/>
                    <animate attributeName="y2" values="140;145;140" dur="0.55s" repeatCount="indefinite"/>
                </line>
                <line x1="130" y1="115" x2="125" y2="135">
                    <animate attributeName="y1" values="115;120;115" dur="0.5s" repeatCount="indefinite"/>
                    <animate attributeName="y2" values="135;140;135" dur="0.5s" repeatCount="indefinite"/>
                </line>
            </g>
        </svg>
    `,
    snowy: `
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="snowCloudGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style="stop-color:#C8D8E8;stop-opacity:1" />
                    <stop offset="100%" style="stop-color:#A8B8C8;stop-opacity:1" />
                </linearGradient>
            </defs>
            <ellipse cx="70" cy="80" rx="35" ry="30" fill="url(#snowCloudGradient)"/>
            <ellipse cx="100" cy="70" rx="40" ry="35" fill="url(#snowCloudGradient)"/>
            <ellipse cx="130" cy="80" rx="35" ry="30" fill="url(#snowCloudGradient)"/>
            <rect x="50" y="80" width="100" height="25" fill="url(#snowCloudGradient)"/>
            <g fill="#FFFFFF">
                <circle cx="70" cy="125" r="4">
                    <animate attributeName="cy" values="115;145;115" dur="3s" repeatCount="indefinite"/>
                    <animate attributeName="opacity" values="1;0;1" dur="3s" repeatCount="indefinite"/>
                </circle>
                <circle cx="90" cy="130" r="4">
                    <animate attributeName="cy" values="120;150;120" dur="3.5s" repeatCount="indefinite"/>
                    <animate attributeName="opacity" values="1;0;1" dur="3.5s" repeatCount="indefinite"/>
                </circle>
                <circle cx="110" cy="125" r="4">
                    <animate attributeName="cy" values="115;145;115" dur="3.2s" repeatCount="indefinite"/>
                    <animate attributeName="opacity" values="1;0;1" dur="3.2s" repeatCount="indefinite"/>
                </circle>
                <circle cx="130" cy="130" r="4">
                    <animate attributeName="cy" values="120;150;120" dur="3.3s" repeatCount="indefinite"/>
                    <animate attributeName="opacity" values="1;0;1" dur="3.3s" repeatCount="indefinite"/>
                </circle>
            </g>
        </svg>
    `,
    partly_cloudy: `
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <radialGradient id="partlySunGradient" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" style="stop-color:#FFD700;stop-opacity:1" />
                    <stop offset="100%" style="stop-color:#FFA500;stop-opacity:1" />
                </radialGradient>
                <linearGradient id="partlyCloudGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style="stop-color:#FFFFFF;stop-opacity:1" />
                    <stop offset="100%" style="stop-color:#D8D8D8;stop-opacity:1" />
                </linearGradient>
            </defs>
            <g>
                <circle cx="70" cy="70" r="25" fill="url(#partlySunGradient)">
                    <animate attributeName="r" values="25;27;25" dur="2s" repeatCount="indefinite"/>
                </circle>
                <g stroke="#FFD700" stroke-width="3" stroke-linecap="round">
                    <line x1="70" y1="35" x2="70" y2="25"/>
                    <line x1="100" y1="40" x2="107" y2="33"/>
                    <line x1="105" y1="70" x2="115" y2="70"/>
                    <line x1="40" y1="40" x2="33" y2="33"/>
                    <line x1="35" y1="70" x2="25" y2="70"/>
                </g>
            </g>
            <g>
                <ellipse cx="110" cy="110" rx="30" ry="25" fill="url(#partlyCloudGradient)">
                    <animate attributeName="cx" values="110;113;110" dur="3s" repeatCount="indefinite"/>
                </ellipse>
                <ellipse cx="135" cy="100" rx="35" ry="30" fill="url(#partlyCloudGradient)">
                    <animate attributeName="cy" values="100;98;100" dur="3s" repeatCount="indefinite"/>
                </ellipse>
                <ellipse cx="160" cy="110" rx="30" ry="25" fill="url(#partlyCloudGradient)">
                    <animate attributeName="cx" values="160;157;160" dur="3s" repeatCount="indefinite"/>
                </ellipse>
                <rect x="95" y="110" width="85" height="20" fill="url(#partlyCloudGradient)"/>
            </g>
        </svg>
    `,
    stormy: `
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="stormCloudGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style="stop-color:#3A3A3A;stop-opacity:1" />
                    <stop offset="100%" style="stop-color:#1A1A1A;stop-opacity:1" />
                </linearGradient>
            </defs>
            <ellipse cx="70" cy="70" rx="35" ry="30" fill="url(#stormCloudGradient)"/>
            <ellipse cx="100" cy="60" rx="40" ry="35" fill="url(#stormCloudGradient)"/>
            <ellipse cx="130" cy="70" rx="35" ry="30" fill="url(#stormCloudGradient)"/>
            <rect x="50" y="70" width="100" height="25" fill="url(#stormCloudGradient)"/>
            <path d="M 100 105 L 95 125 L 105 125 L 100 145 L 110 125 L 100 125 Z" fill="#FFD700">
                <animate attributeName="opacity" values="1;0.3;1" dur="0.3s" repeatCount="indefinite"/>
            </path>
        </svg>
    `
};

function getWeatherIcon(condition) {
    const conditionLower = condition.toLowerCase();
    
    if (conditionLower.includes('sunny') || conditionLower.includes('clear')) {
        return weatherIcons.sunny;
    } else if (conditionLower.includes('rain') || conditionLower.includes('drizzle')) {
        return weatherIcons.rainy;
    } else if (conditionLower.includes('snow') || conditionLower.includes('sleet')) {
        return weatherIcons.snowy;
    } else if (conditionLower.includes('storm') || conditionLower.includes('thunder')) {
        return weatherIcons.stormy;
    } else if (conditionLower.includes('partly') || conditionLower.includes('partial')) {
        return weatherIcons.partly_cloudy;
    } else if (conditionLower.includes('cloud') || conditionLower.includes('overcast')) {
        return weatherIcons.cloudy;
    } else {
        return weatherIcons.partly_cloudy;
    }
}