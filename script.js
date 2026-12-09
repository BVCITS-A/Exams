/* ==========================================================
   ADITYA UNIVERSITY EXAMINATIONS PORTAL - GLOBAL JAVASCRIPT
   ========================================================== */

// --- 1. Filter Function for Examination Notifications ---
function filterNotifications() {
    let progFilter = document.getElementById('filter-program') ? document.getElementById('filter-program').value : 'all';
    let regFilter = document.getElementById('filter-regulation') ? document.getElementById('filter-regulation').value : 'all';
    let typeFilter = document.getElementById('filter-type') ? document.getElementById('filter-type').value : 'all';
    let searchText = document.getElementById('notif-search') ? document.getElementById('notif-search').value.toLowerCase() : '';

    let table = document.getElementById('notif-table');
    if (!table) return;
    let tr = table.getElementsByTagName('tr');

    for (let i = 1; i < tr.length; i++) {
        let row = tr[i];
        let rowProgram = row.getAttribute('data-program');
        let rowRegulation = row.getAttribute('data-regulation');
        let rowType = row.getAttribute('data-type');
        let rowText = row.innerText.toLowerCase();

        let progMatch = (progFilter === 'all' || rowProgram === progFilter);
        let regMatch = (regFilter === 'all' || rowRegulation === regFilter);
        let typeMatch = (typeFilter === 'all' || rowType === typeFilter);
        let searchMatch = rowText.indexOf(searchText) > -1;

        if (progMatch && regMatch && typeMatch && searchMatch) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    }
}

// --- 2. Filter Logic for Model & Old Question Papers ---
let selectedReg = 'all';
let selectedProg = 'all';
let selectedSem = 'all';

function selectRegulation(btnElement, regValue) {
    let buttons = document.querySelectorAll('#reg-pills .pill-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    btnElement.classList.add('active');
    selectedReg = regValue;
    filterQuestionPapers();
}

function selectProgram(btnElement, progValue) {
    let buttons = document.querySelectorAll('#prog-pills .pill-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    btnElement.classList.add('active');
    selectedProg = progValue;
    filterQuestionPapers();
}

function selectSemester(btnElement, semValue) {
    let buttons = document.querySelectorAll('#sem-tabs .sem-tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    btnElement.classList.add('active');
    selectedSem = semValue;
    filterQuestionPapers();
}

function filterQuestionPapers() {
    let searchInput = document.getElementById('paper-search');
    let searchText = searchInput ? searchInput.value.toLowerCase() : '';
    let table = document.getElementById('papers-table');
    if (!table) return;

    let tr = table.getElementsByTagName('tr');

    for (let i = 1; i < tr.length; i++) {
        let row = tr[i];
        let rowReg = row.getAttribute('data-reg');
        let rowProg = row.getAttribute('data-prog');
        let rowSem = row.getAttribute('data-sem');
        let rowText = row.innerText.toLowerCase();

        let regMatch = (selectedReg === 'all' || rowReg === selectedReg);
        let progMatch = (selectedProg === 'all' || rowProg === selectedProg);
        let semMatch = (selectedSem === 'all' || rowSem === selectedSem);
        let searchMatch = rowText.indexOf(searchText) > -1;

        if (regMatch && progMatch && semMatch && searchMatch) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    }
}

// --- 3. Mock Result Lookup Function ---
function searchResult() {
    let htNo = document.getElementById('ht-number').value.trim();
    let resultBox = document.getElementById('result-output');
    
    if (htNo === '') {
        alert('Please enter a valid Register / Hall Ticket Number!');
        return;
    }

    if (resultBox) {
        resultBox.style.display = 'block';
        document.getElementById('disp-ht').innerText = htNo.toUpperCase();
    }
}