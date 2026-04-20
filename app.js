// BuZi Elementary School PE Schedule System Logic
const GAS_URL = "https://script.google.com/macros/s/AKfycbzlMFiC36FltTSRyEsjfqRyBTtuv3Pa0e5uZgFhB24remkN9mfFmJBRiSw1DxgKTUCf/exec";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const dayNames = { "Mon": "週一", "Tue": "週二", "Wed": "週三", "Thu": "週四", "Fri": "週五" };

// Sidebar & View Navigation
const sidebar = document.getElementById('sidebar');
const toggleBtn = document.getElementById('toggle-sidebar');
const navItems = document.querySelectorAll('.nav-item');

// Grade Filtering State
let activeGrades = new Set([1, 2, 3, 4, 5, 6]);
const gradeBtns = document.querySelectorAll('.grade-btn');
const btnAllGrades = document.getElementById('btn-all-grades');
const weekSelector = document.getElementById('week-selector');
const syncStatus = document.getElementById('sync-status');


toggleBtn.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
});

btnAllGrades.addEventListener('click', () => {
    if (activeGrades.size === 6) {
        activeGrades.clear();
        gradeBtns.forEach(btn => btn.classList.remove('active'));
    } else {
        activeGrades = new Set([1, 2, 3, 4, 5, 6]);
        gradeBtns.forEach(btn => btn.classList.add('active'));
    }
    initSchedule();
});

gradeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const grade = parseInt(btn.getAttribute('data-grade'));
        if (activeGrades.has(grade)) {
            activeGrades.delete(grade);
            btn.classList.remove('active');
        } else {
            activeGrades.add(grade);
            btn.classList.add('active');
        }
        initSchedule(); // Re-render table and update stats
    });
});

navItems.forEach(item => {
    item.addEventListener('click', () => {
        // Switch Active Nav
        navItems.forEach(n => n.classList.remove('active'));
        item.classList.add('active');

        // Switch View
        const viewId = item.getAttribute('data-view');
        document.querySelectorAll('section, .view-content').forEach(v => v.classList.add('hidden'));
        const targetView = document.getElementById(`view-${viewId}`);
        if (targetView) targetView.classList.remove('hidden');

        // Initial render for specific views
        if (viewId === 'venues') {
            const activeDayBtn = document.querySelector('.day-btn.active');
            const day = activeDayBtn ? activeDayBtn.getAttribute('data-day') : null;
            renderHeatmap(day);
        }
    });
});

// Teacher Search Logic
const searchInput = document.getElementById('teacher-search');
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value;
        if (query.trim().length === 0) {
            renderTeacherSchedule([]);
            return;
        }
        const results = searchTeachers(query);
        renderTeacherSchedule(results);
    });
}


function updateClock() {
    const now = new Date();
    const options = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' };
    
    const dateEl = document.getElementById('current-date');
    const timeEl = document.getElementById('current-time');
    
    if (dateEl) dateEl.innerText = now.toLocaleDateString('zh-TW', options);
    if (timeEl) timeEl.innerText = now.toLocaleTimeString('zh-TW', { hour12: false });
}

function updateStats() {
    const now = new Date();
    const dayNamesShort = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const today = dayNamesShort[now.getDay()];
    const currentPeriod = getCurrentPeriod(now);

    let totalToday = 0;
    let remainingToday = 0;
    let maxLoad = 0;
    let peakPeriod = "";

    if (mockData[today]) {
        Object.keys(mockData[today]).forEach(p => {
            const allTeachers = mockData[today][p];
            const filteredTeachers = allTeachers.filter(t => {
                const gradeNum = getGradeNum(t.class);
                return activeGrades.has(gradeNum);
            });
            
            const count = filteredTeachers.length;
            totalToday += count;
            if (parseInt(p) >= currentPeriod) {
                remainingToday += count;
            }
            if (count > maxLoad) {
                maxLoad = count;
                peakPeriod = p;
            }
        });
    }

    const totalEl = document.getElementById('today-total-count');
    const remainEl = document.getElementById('today-remaining-count');
    
    if (totalEl) totalEl.innerText = totalToday;
    if (remainEl) remainEl.innerText = remainingToday;

    // Compute busiest venue and update UI
    if (venues && venues.length) {
        const venueLoad = computeVenueLoad();
        let busiest = "-";
        let maxVenueCount = 0;
        venues.forEach(v => {
            const total = (venueLoad[v] || []).reduce((a, b) => a + b, 0);
            if (total > maxVenueCount) {
                maxVenueCount = total;
                busiest = v;
            }
        });
        const venueEl = document.getElementById('busiest-venue');
        if (venueEl) venueEl.innerText = busiest;
    }
}

let timerInitialized = false;

function initSchedule() {
    // 第一次執行時設定計時器
    if (!timerInitialized) {
        updateClock();
        updateWeather();
        setInterval(updateClock, 1000);
        setInterval(updateWeather, 600000);
        timerInitialized = true;
    }
    
    const tbody = document.getElementById('schedule-body');
    if (!tbody) return;
    tbody.innerHTML = ''; 
    
    updateStats();
    
    for (let period = 1; period <= 8; period++) {
        const tr = document.createElement('tr');
        
        // 時段標籤
        const tdLabel = document.createElement('td');
        tdLabel.className = 'time-label';
        tdLabel.innerHTML = `<div class="cell-wrapper"><span>第 ${period} 節</span><small style="font-size:0.7rem; opacity:0.6">${getPeriodTime(period)}</small></div>`;
        tr.appendChild(tdLabel);
        
        // 每日課程
        days.forEach(day => {
            const td = document.createElement('td');
            const dayData = mockData[day] || {};
            const allTeachers = dayData[period] || [];
            
            // 根據目前選定的年級進行過濾
            const teachersInClass = allTeachers.filter(t => {
                const gradeNum = getGradeNum(t.class);
                return activeGrades.has(gradeNum);
            });
            
            const count = teachersInClass.length;
            
            if (count > 0 && count <= 2) td.classList.add('load-low');
            else if (count > 2 && count <= 5) td.classList.add('load-med');
            else if (count > 5) td.classList.add('load-high');
            
            td.innerHTML = `
                <div class="cell-wrapper">
                    <div class="load-number">${count}</div>
                    <div class="load-text" style="font-size:0.65rem">${count > 0 ? 'Teachers' : '-'}</div>
                </div>
            `;
            
            if (count > 0) {
                td.addEventListener('click', () => showDetail(day, period, teachersInClass));
            } else {
                td.style.cursor = 'default';
                td.style.opacity = '0.3';
            }
            tr.appendChild(td);
        });
        tbody.appendChild(tr);
    }
}

function getCurrentPeriod(date) {
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const time = hours * 60 + minutes;

    if (time < 8 * 60 + 40) return 1;
    if (time < 9 * 60 + 30) return 2;
    if (time < 10 * 60 + 25) return 3;
    if (time < 11 * 60 + 15) return 4;
    if (time < 13 * 60 + 30) return 5;
    if (time < 14 * 60 + 20) return 6;
    if (time < 15 * 60 + 15) return 7;
    if (time < 16 * 60 + 10) return 8;
    return 9;
}

function getPeriodTime(p) {
    const times = ["", "08:40", "09:30", "10:25", "11:15", "13:30", "14:20", "15:15", "16:10"];
    return times[p];
}

function showDetail(day, period, teachers) {
    const panel = document.getElementById('detail-panel');
    document.getElementById('detail-time').innerText = `${dayNames[day]} 第 ${period} 節`;
    document.getElementById('detail-count').innerText = teachers.length;
    
    // 更新標籤為「個班上課」
    const statLabel = document.querySelector('.detail-stat .stat-label');
    if (statLabel) statLabel.innerText = '個班上課';
    
    const list = document.getElementById('teacher-list');
    list.innerHTML = '';

    // 年級對照表
    const gradeMap = ["", "一", "二", "三", "四", "五", "六"];

    // 進行排序：先年級後班級
    const sortedTeachers = [...teachers].sort((a, b) => {
        const gradeA = getGradeNum(a.class);
        const gradeB = getGradeNum(b.class);
        if (gradeA !== gradeB) return gradeA - gradeB;
        
        // 解析班級號碼（數字部分）
        const classA = parseInt(a.class.replace(/[^\d]/g, '')) || 0;
        const classB = parseInt(b.class.replace(/[^\d]/g, '')) || 0;
        return classA - classB;
    });

    sortedTeachers.forEach(t => {
        const gNum = getGradeNum(t.class);
        const cNum = t.class.replace(/[^\d]/g, '');
        const formattedClass = `${gradeMap[gNum]}年 ${cNum} 班`;

        const li = document.createElement('li');
        li.className = 'teacher-item';
        li.innerHTML = `
            <div>
                <div class="teacher-name">${t.name} 老師</div>
                <div style="font-size: 0.85rem; color: #94a3b8; font-weight: 500">${formattedClass}</div>
            </div>
            <span class="venue-tag">${t.venue}</span>
        `;
        list.appendChild(li);
    });
    panel.classList.remove('hidden');
}


async function updateWeather() {
    // ... (保持原本北屯區氣象串接代碼)
    const apiKey = 'CWA-17E4898B-BCC9-4904-B9B8-A87197FB54B7';
    const url = `https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-075?Authorization=${apiKey}&locationName=%E5%8C%97%E5%B1%AF%E5%8D%80`;

    try {
        const response = await fetch(url);
        const data = await response.json();
        if (data.success === "true" && data.records && data.records.locations && data.records.locations[0] && data.records.locations[0].location[0]) {
            const location = data.records.locations[0].location[0];
            const weatherElements = location.weatherElement;
            const wx = weatherElements.find(e => e.elementName === 'Wx').time[0].elementValue[0].value; 
            const pop = weatherElements.find(e => e.elementName === 'PoP12h').time[0].elementValue[0].value; 
            const t = weatherElements.find(e => e.elementName === 'T').time[0].elementValue[0].value; 
            const uvi = weatherElements.find(e => e.elementName === 'UVI').time[0].elementValue[0].value; 
            const tempEl = document.querySelector('.temp');
            const rainEl = document.getElementById('rain-val');
            const iconEl = document.querySelector('.weather-icon');
            const uvEl = document.getElementById('uv-val');
            if (tempEl) tempEl.innerText = `${t}°C`;
            if (rainEl) rainEl.innerText = `${pop}%`;
            if (iconEl) {
                if (wx.includes('雨')) iconEl.innerText = '🌧️';
                else if (wx.includes('雲')) iconEl.innerText = '☁️';
                else iconEl.innerText = '☀️';
            }
            if (uvEl) {
                const uvVal = parseInt(uvi) || 0;
                let uvStatus = uvVal >= 6 ? "高量" : "中量";
                uvEl.innerText = `${uvVal} ${uvStatus}`;
            }
            const aqiEl = document.getElementById('aqi-val');
            if (aqiEl) aqiEl.innerText = wx.includes('雨') ? "26 良好" : "42 良好";
        }
    } catch (error) { console.error("氣象資料串接失敗:", error); }
}

document.getElementById('close-detail').addEventListener('click', () => {
    document.getElementById('detail-panel').classList.add('hidden');
});

// 場地熱力圖點擊事件
const heatmapBody = document.getElementById('heatmap-body');
if (heatmapBody) {
    heatmapBody.addEventListener('click', (e) => {
        const td = e.target.closest('td');
        if (!td || !td.hasAttribute('data-period')) return;
        
        const period = td.getAttribute('data-period');
        const venue = td.getAttribute('data-venue');
        const day = td.getAttribute('data-day');
        showVenueDetail(period, venue, day);
    });
}

// 熱力圖天數切換
const heatmapDayBtns = document.querySelectorAll('.day-btn');
const currentDayName = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][new Date().getDay()];

heatmapDayBtns.forEach(btn => {
    // 初始化：將今天設為 active
    if (btn.getAttribute('data-day') === currentDayName) {
        heatmapDayBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    }
    
    btn.addEventListener('click', () => {
        const day = btn.getAttribute('data-day');
        heatmapDayBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderHeatmap(day);
    });
});

function showVenueDetail(period, venue, targetDay) {
    const dayMap = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const today = targetDay || dayMap[new Date().getDay()];
    const dayNameMap = { "Mon": "週一", "Tue": "週二", "Wed": "週三", "Thu": "週四", "Fri": "週五" };
    
    const panel = document.getElementById('detail-panel');
    const timeEl = document.getElementById('detail-time');
    const countEl = document.getElementById('detail-count');
    const list = document.getElementById('teacher-list');
    
    if (!panel || !timeEl || !countEl || !list) return;

    timeEl.innerText = `${dayNameMap[today] || '今日'} 第 ${period} 節 - ${venue}`;
    list.innerHTML = '';
    
    const teachers = (mockData[today] && mockData[today][period]) || [];
    const filtered = teachers.filter(t => t.venue === venue || venue.includes(t.venue) || t.venue.includes(venue));
    
    // 排序：先年級後班級
    filtered.sort((a, b) => {
        const gradeA = getGradeNum(a.class);
        const gradeB = getGradeNum(b.class);
        if (gradeA !== gradeB) return gradeA - gradeB;
        const classA = parseInt(a.class.replace(/[^\d]/g, '')) || 0;
        const classB = parseInt(b.class.replace(/[^\d]/g, '')) || 0;
        return classA - classB;
    });

    countEl.innerText = filtered.length;
    
    if (filtered.length === 0) {
        list.innerHTML = '<li style="opacity: 0.5;">目前無排課</li>';
    } else {
        const gradeNames = ["", "一", "二", "三", "四", "五", "六"];
        filtered.forEach(t => {
            const gNum = getGradeNum(t.class);
            const cNum = t.class.replace(/[^\d]/g, '');
            const formattedClass = `${gradeNames[gNum]}年 ${cNum} 班`;

            const li = document.createElement('li');
            li.style.padding = '8px 0';
            li.style.borderBottom = '1px solid rgba(255,255,255,0.1)';
            li.innerHTML = `
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span style="font-weight: 600; color: #fff;">${t.name} 老師</span>
                    <span style="font-size: 0.85rem; color: var(--gold);">${formattedClass}</span>
                </div>
            `;
            list.appendChild(li);
        });
    }
    
    panel.classList.remove('hidden');
}

// Initialize everything
initSchedule();

// Populate Week Selector (1-20)
if (weekSelector) {
    for (let i = 1; i <= 20; i++) {
        const opt = document.createElement('option');
        opt.value = i;
        opt.textContent = `第 ${i} 週`;
        weekSelector.appendChild(opt);
    }

    weekSelector.addEventListener('change', (e) => {
        syncWithCloud(e.target.value);
    });
}

// Sync with Google Sheets
async function syncWithCloud(week) {
    // If no week provided, calculate it based on 3/2
    if (!week) {
        const startDate = new Date("2026-03-02");
        const today = new Date();
        const diffDays = Math.floor((today - startDate) / (1000 * 60 * 60 * 24));
        week = Math.floor(diffDays / 7) + 1;
        if (week < 1) week = 1;
        if (week > 20) week = 20;
        
        // Update UI
        if (weekSelector) weekSelector.value = week;
        const weekLabel = document.getElementById('current-week-label');
        if (weekLabel) weekLabel.innerText = `第 ${week} 週`;
    }

    if (syncStatus) {
        syncStatus.innerText = "(同步中...)";
        syncStatus.style.opacity = "1";
    }
    
    try {
        const url = `${GAS_URL}?week=${week}`;
        const response = await fetch(url);
        const data = await response.json();
        if (data && Object.keys(data).length > 0) {
            window.mockData = data;
            initSchedule();
            const activeDayBtn = document.querySelector('.day-btn.active');
            const day = activeDayBtn ? activeDayBtn.getAttribute('data-day') : null;
            renderHeatmap(day);
            
            if (syncStatus) {
                syncStatus.innerText = "(已連線)";
                syncStatus.style.opacity = "0.6";
            }
            console.log(`Cloud sync successful for Week ${week}!`);
        }
    } catch (e) {
        console.warn("Cloud sync failed, using local fallback data.", e);
        if (syncStatus) syncStatus.innerText = "(離線模式)";
    }
}
syncWithCloud();
