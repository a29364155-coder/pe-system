// utils.js – shared utilities for the PE schedule system

const venues = [
    "操場",
    "籃球場(北) 綜合排球場",
    "籃球場(南) 綜合躲避球場",
    "羽球場(北)",
    "羽球場(南)",
    "南穿堂",
    "北穿堂",
    "草皮區",
    "D棟通廊(東)",
    "D棟通廊(西)",
    "車道前廊",
    "橘色廣場",
    "樂活教室(桌球室)",
    "樂活教室(體操室)"
];
const gradeMap = { "一": 1, "二": 2, "三": 3, "四": 4, "五": 5, "六": 6 };

function getGradeNum(className) {
    if (!className) return 0;
    const firstChar = className.charAt(0);
    // 支援 中文(一~六) 與 數字(1~6)
    if (gradeMap[firstChar]) return gradeMap[firstChar];
    const num = parseInt(firstChar);
    if (!isNaN(num)) return num;
    return 0;
}

// Compute load per venue for the current day across all periods
function computeVenueLoad(targetDay) {
    const dayMap = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const today = targetDay || dayMap[new Date().getDay()];
    const venueLoad = {};
    
    venues.forEach(v => venueLoad[v] = Array(8).fill(0));
    
    if (typeof mockData !== 'undefined' && mockData[today]) {
        Object.keys(mockData[today]).forEach(p => {
            const periodIdx = parseInt(p) - 1;
            if (periodIdx >= 0 && periodIdx < 8) {
                const teachers = mockData[today][p];
                teachers.forEach(t => {
                    // Fuzzy match: check if t.venue is part of any canonical venue name
                    const canonicalVenue = venues.find(v => v.includes(t.venue) || t.venue.includes(v));
                    if (canonicalVenue) {
                        venueLoad[canonicalVenue][periodIdx]++;
                    }
                });
            }
        });
    }
    return venueLoad;
}

// Simple pinyin map for common surnames
const pinyinMap = {
    "張": "zhang", "鄭": "zheng", "胡": "hu", "柯": "ke", "高": "gao",
    "許": "xu", "曾": "zeng", "蔡": "cai", "林": "lin", "陳": "chen"
};

function searchTeachers(query) {
    const normalized = query.trim().toLowerCase();
    const pinyin = normalized.replace(/[\u4e00-\u9fa5]/g, ch => pinyinMap[ch] || "");
    const results = [];
    if (typeof mockData === 'undefined') return [];
    
    Object.keys(mockData).forEach(day => {
        const dayData = mockData[day];
        Object.keys(dayData).forEach(period => {
            const teachers = dayData[period];
            teachers.forEach(t => {
                const nameLC = t.name.toLowerCase();
                if (nameLC.includes(normalized) || nameLC.includes(pinyin)) {
                    results.push({
                        name: t.name,
                        venue: t.venue,
                        class: t.class,
                        day: day,
                        period: period
                    });
                }
            });
        });
    });
    return results;
}

function renderHeatmap(targetDay) {
    const tbody = document.getElementById('heatmap-body');
    const headerRow = document.getElementById('heatmap-header');
    if (!tbody || !headerRow) return;

    // Determine target day for labels
    const dayMap = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const currentDay = targetDay || dayMap[new Date().getDay()];

    // Inject Venue Headers if empty
    if (headerRow.children.length === 1) {
        venues.forEach(v => {
            const th = document.createElement('th');
            th.innerText = v;
            headerRow.appendChild(th);
        });
        const thTotal = document.createElement('th');
        thTotal.innerText = "總計";
        thTotal.style.background = "rgba(255,215,0,0.1)";
        headerRow.appendChild(thTotal);
    }

    const venueLoad = computeVenueLoad(currentDay);
    tbody.innerHTML = '';
    for (let period = 1; period <= 8; period++) {
        const tr = document.createElement('tr');
        const th = document.createElement('th');
        th.innerText = `第 ${period} 節`;
        tr.appendChild(th);
        
        let rowTotal = 0;
        venues.forEach(v => {
            const td = document.createElement('td');
            const load = (venueLoad[v] && venueLoad[v][period - 1]) || 0;
            rowTotal += load;
            td.innerText = load;
            td.style.cursor = 'pointer';
            td.setAttribute('data-period', period);
            td.setAttribute('data-venue', v);
            td.setAttribute('data-day', currentDay);
            
            if (load > 0 && load <= 2) td.classList.add('load-low');
            else if (load > 2 && load <= 5) td.classList.add('load-med');
            else if (load > 5) td.classList.add('load-high');
            tr.appendChild(td);
        });

        // Add row total
        const tdTotal = document.createElement('td');
        tdTotal.innerText = rowTotal;
        tdTotal.classList.add('col-total');
        tr.appendChild(tdTotal);
        
        tbody.appendChild(tr);
    }
}

function renderTeacherSchedule(results) {
    const tbody = document.getElementById('teacher-schedule-body');
    if (!tbody) return;
    tbody.innerHTML = '';
    
    if (results.length === 0) {
        tbody.innerHTML = '<tr><td colspan="3" style="text-align:center; padding: 2rem; opacity: 0.5;">未搜尋到相關老師或目前無課程</td></tr>';
        return;
    }

    const dayMap = { "Mon": "週一", "Tue": "週二", "Wed": "週三", "Thu": "週四", "Fri": "週五" };

    results.sort((a, b) => {
        const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
        if (days.indexOf(a.day) !== days.indexOf(b.day)) return days.indexOf(a.day) - days.indexOf(b.day);
        return a.period - b.period;
    });

    results.forEach(r => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${dayMap[r.day]} 第 ${r.period} 節</td>
            <td>${r.class}</td>
            <td><span class="venue-tag">${r.venue}</span></td>
        `;
        tbody.appendChild(tr);
    });
}
