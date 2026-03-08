const fs = require('fs');
const ejs = require('ejs');
const talks = require('./talks.json');

const STYLE_PATH = './style.css';
const SCRIPT_PATH = './script.js';
const TEMPLATE_PATH = './template.ejs';
const OUTPUT_DIR = './dist';
const OUTPUT_PATH = `${OUTPUT_DIR}/index.html`;

function generateSchedule() {
    let scheduleHtml = '';
    let currentTime = new Date();
    currentTime.setHours(10, 0, 0, 0);

    talks.forEach((talk, index) => {
        if (index === 3) {
            // Lunch Break
            const breakStartTime = new Date(currentTime.getTime());
            const breakEndTime = new Date(breakStartTime.getTime() + 60 * 60 * 1000);
            scheduleHtml += `<div class="break">`;
            scheduleHtml += `<div class="break-time">${formatTime(breakStartTime)} - ${formatTime(breakEndTime)}</div>`;
            scheduleHtml += `<div class="break-text">Lunch Break</div>`;
            scheduleHtml += `</div>`;
            currentTime = breakEndTime;

            // 10 min transition
            const transitionStartTime = new Date(currentTime.getTime());
            const transitionEndTime = new Date(transitionStartTime.getTime() + 10 * 60 * 1000);
            currentTime = transitionEndTime;
        }

        const talkStartTime = new Date(currentTime.getTime());
        const talkEndTime = new Date(talkStartTime.getTime() + talk.duration * 60 * 1000);

        scheduleHtml += `<div class="talk" data-categories="${talk.categories.join(', ')}">`;
        scheduleHtml += `<div class="talk-time">${formatTime(talkStartTime)} - ${formatTime(talkEndTime)}</div>`;
        scheduleHtml += `<h2 class="talk-title">${talk.title}</h2>`;
        scheduleHtml += `<div class="talk-speakers">By: ${talk.speakers.join(', ')}</div>`;
        scheduleHtml += `<p>${talk.description}</p>`;
        scheduleHtml += `<div class="talk-categories">${talk.categories.map(cat => `<span>${cat}</span>`).join('')}</div>`;
        scheduleHtml += `</div>`;
        
        const transitionStartTime = new Date(talkEndTime.getTime());
        const transitionEndTime = new Date(transitionStartTime.getTime() + 10 * 60 * 1000);
        currentTime = transitionEndTime;
    });

    return scheduleHtml;
}

function formatTime(date) {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

const style = fs.readFileSync(STYLE_PATH, 'utf-8');
const script = fs.readFileSync(SCRIPT_PATH, 'utf-8');
const schedule = generateSchedule();

ejs.renderFile(TEMPLATE_PATH, { style, script, schedule }, (err, html) => {
    if (err) {
        console.error(err);
        return;
    }
    if (!fs.existsSync(OUTPUT_DIR)){
        fs.mkdirSync(OUTPUT_DIR);
    }
    fs.writeFileSync(OUTPUT_PATH, html);
    console.log(`Successfully generated ${OUTPUT_PATH}`);
});
