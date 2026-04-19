


const cookieBtn = document.getElementById('cookie-btn');

cookieBtn.addEventListener('click', () => {


    score++;
    //ตัวเพิ่มscore เมื่อคลิก
    const scoreDisplay = document.getElementById('score-autotext');
    if (scoreDisplay) {
        scoreDisplay.innerText = score.toFixed(2);
    }

    cookieBtn.classList.remove('click-animation');
    //  บังคับให้ Browser รับรู้การเปลี่ยนแปลง (Force Reflow)
    void cookieBtn.offsetWidth;

    //  ใส่คลาสกลับเข้าไปเพื่อให้เล่น Animation
    cookieBtn.classList.add('click-animation');



});


//กดคลิก
cookieBtn.addEventListener('click', (e) => {
    // 1. สร้างกล่องหลัก (Container)
    const scorePop = document.createElement('div');
    scorePop.style.display = 'flex';
    scorePop.style.flexDirection = 'column';


    // 2. ใส่รูปไอคอนที่เตรียมไว้ (สร้างแท็ก img)
    const icon = document.createElement('img');
    icon.src = '/src/icon/fireplace/star.png';
    icon.style.width = '40px'; // ปรับขนาดรูปตามต้องการ
    icon.style.height = '40px';
    icon.style.marginRight = '8px'; // ระยะห่างระหว่างรูปกับตัวเลข
    icon.style.boxShadow = 'white'
    icon.style.filter = 'drop-shadow(0px 0px 3px rgba(226, 225, 225, 0.8))';

    // 3. สร้างตัวเลข +1
    const text = document.createElement('span');
    text.innerText = '+1';
    text.style.fontWeight = 'bold';

    scorePop.style.display = 'flex';
    scorePop.style.alignItems = 'center';
    scorePop.style.position = 'absolute';
    scorePop.style.color = 'black';
    scorePop.style.fontWeight = 'bold';
    scorePop.style.zIndex = '9999';
    scorePop.style.pointerEvents = 'none';

    scorePop.appendChild(text);
    scorePop.appendChild(icon);

    document.body.appendChild(scorePop);


    const randomX = (Math.random() - 0.5) * 40; // สุ่มซ้าย-ขวาไม่เกิน 20px
    scorePop.style.left = `${e.pageX + randomX}px`;

    // --- ส่วน Animation (โค้ดเดิมของคุณ) ---
    setTimeout(() => {
        scorePop.style.transform = 'translateY(-100px)';
        scorePop.style.opacity = '0';
        scorePop.style.transition = 'all 0.6s ease-out'; // เพิ่ม transition ให้ลื่นไหล
    }, 10);

    setTimeout(() => scorePop.remove(), 600);
});



//ส่วนการเพิ่มคะแนน  ต่อ/วิ
let score = 0;
let autoClickRate = 0;

const scoreDisplay = document.getElementById('score-autotext');
const autoRateDisplay = document.getElementById('auto-rate-text');

setInterval(() => {
    if (autoClickRate > 0) {
        score += autoClickRate;
        scoreDisplay.textContent = score.toFixed(2); // อัปเดตเฉพาะตัวเลขคะแนน

        checkSantaEvolution();
        //iconPop fireplace
        spawnFloatingScore()

    }
}, 1000); // ทำงานทุกๆ 1 วินาที




// ฟังก์ชันรวมสำหรับอัปเดตหน้าจอ
function updateUI() {
    // 1. อัปเดตคะแนนหลัก
    scoreDisplay.textContent = score.toFixed(2);

    // 2. อัปเดตคะแนนต่อวินาทีรวม
    if (autoRateDisplay) {
        autoRateDisplay.textContent = `${autoClickRate.toFixed(2)}`;
    }

    Object.keys(upgrades).forEach(name => {
        const costEl = document.getElementById(`${name}-cost`);
        const totalEl = document.getElementById(`${name}-total-rate`);

        if (costEl) costEl.textContent = window[name + "Cost"];
        if (totalEl) totalEl.textContent = window[name + "TotalRate"].toFixed(2);
    });

    checkSantaEvolution();

    // ป้องกันการเซฟทับค่า 0 ตอนโหลดหน้าแรกๆ
    if (score > 0 || autoClickRate > 0) {
        saveGame();
    }
}




//ค่าเริ่มต้น
let fireplaceCost = 50;
let ChristmasTreecost = 500;
let TableCost = 2000;
let FactoryCost = 10000;

//ยอดรวมเมื่อซื้อแล้ว
let fireplaceTotalRate = 0;
let ChristmasTreeTotalRate = 0;
let TableTotalRate = 0;
let FactoryTotalRate = 0;





//ส่วนนี้เมื่อซื้อ
// --- ฟังก์ชัน 1: ปล่องไฟ ---
function buyfireplace() {

    if (score >= fireplaceCost) {
        score -= fireplaceCost;
        autoClickRate += 1.0;
        //รวมยอด
        fireplaceTotalRate += 1.0;

        fireplaceCost = Math.floor(fireplaceCost * 1.15);

        const fireTotaldisplay = document.getElementById('fireplace-total-rate')
        if (fireTotaldisplay) {
            fireTotaldisplay.textContent = fireplaceTotalRate.toFixed(2);
        }

        const fireCostDisplay = document.getElementById('fireplace-cost');
        if (fireCostDisplay) {
            fireCostDisplay.textContent = fireplaceCost;
        }

        // ใส่รูปเข้ากล่องที่ 1
        const slot = document.getElementById('display-fireplace');
        slot.innerHTML = `<img class="w-full h-full object-fill block" style="image-rendering: pixelated;" src="/src/bg/39b94e67b72156a364c7271805b25098.gif">`;


        saveGame();
        updateUI();
    }
}


// --- ฟังก์ชัน 2: ต้นไม้ ---
function buyChristmasTree() {

    if (score >= ChristmasTreecost) {
        score -= ChristmasTreecost;
        autoClickRate += 10.0;
        //รวมยอด
        ChristmasTreeTotalRate += 10.0;

        ChristmasTreecost = Math.floor(ChristmasTreecost * 1.15);

        const ChristmasTotaldisplay = document.getElementById('ChristmasTree-total-rate')
        if (ChristmasTotaldisplay) {
            ChristmasTotaldisplay.textContent = ChristmasTreeTotalRate.toFixed(2);
        }

        const ChristmasTreeDisplay = document.getElementById('ChristmasTree-cost');

        if (ChristmasTreeDisplay) {
            ChristmasTreeDisplay.textContent = ChristmasTreecost;
        }

        // ใส่รูปเข้ากล่องที่ 2
        const slot = document.getElementById('display-ChristmasTree');
        slot.innerHTML = `<img class=" w-full h-full object-cover animate-fade-in" src="/src/bg/umut-keroglu-2.gif">`;

        saveGame();
        updateUI();
    }
}

// --- ฟังก์ชัน 3: โต๊ะอาหาร ---
function buyTable() {
    if (score >= TableCost) {
        score -= TableCost;
        autoClickRate += 50.0;
        TableTotalRate += 50.0;

        // เพิ่มราคา 15%
        TableCost = Math.floor(TableCost * 1.15);

        // --- เพิ่มส่วนอัปเดตตัวเลขบนปุ่ม (เหมือนอันที่ 2) ---
        const tableTotalDisplay = document.getElementById('Table-total-rate');
        if (tableTotalDisplay) {
            tableTotalDisplay.textContent = TableTotalRate.toFixed(2);
        }

        const tableCostDisplay = document.getElementById('Table-cost');
        if (tableCostDisplay) {
            tableCostDisplay.textContent = TableCost;
        }
        // ----------------------------------------------

        const slot = document.getElementById('display-Table');
        slot.innerHTML = `<img class="w-full h-full object-cover animate-fade-in" src="/src/bg/f2eb858b-049e-4a75-b339-8e5ee5354b9a.jpg">`;

        saveGame();
        updateUI();
    }
}


// --- ฟังก์ชัน 4: โรงงาน ---
function buyFactory() {
    if (score >= FactoryCost) {
        score -= FactoryCost;
        autoClickRate += 150.0;
        FactoryTotalRate += 150.0;

        // 1. เพิ่มราคา 15%
        FactoryCost = Math.floor(FactoryCost * 1.15);

        // 2. อัปเดตยอดรวมเฉพาะของโรงงาน (Factory) บนปุ่ม
        const factoryTotalDisplay = document.getElementById('Factory-total-rate');
        if (factoryTotalDisplay) {
            factoryTotalDisplay.textContent = FactoryTotalRate.toFixed(2);
        }

        // 3. อัปเดตราคาใหม่ของโรงงานบนปุ่ม
        const factoryCostDisplay = document.getElementById('Factory-cost');
        if (factoryCostDisplay) {
            factoryCostDisplay.textContent = FactoryCost;
        }

        // 4. ใส่รูปเข้ากล่องที่ 4 (ฝั่งซ้าย)
        const slot = document.getElementById('display-Factory');
        if (slot) {
            slot.innerHTML = `<img class="w-full h-full object-cover animate-fade-in" src="/src/bg/8edc78199f4533e4c21d04d43dd58785.gif">`;
        }

        saveGame();
        updateUI();
    }
}


/////event///////------------------------------------

//buyfireplace(1)

function spawnFloatingScore(event) {
    const floatingDiv = document.createElement('div');
    floatingDiv.style.position = 'fixed';


    const x = event ? event.clientX : window.innerWidth / 2 - 100;
    const y = event ? event.clientY : window.innerHeight / 2 - 350;

    floatingDiv.style.left = (x + (Math.random() * 40 - 20)) + 'px';
    floatingDiv.style.top = (y) + 'px';

    floatingDiv.style.display = 'flex';
    floatingDiv.style.alignItems = 'center';
    floatingDiv.style.pointerEvents = 'none';
    floatingDiv.style.zIndex = '1000';
    floatingDiv.style.transition = 'all 1s cubic-bezier(0.18, 0.89, 0.32, 1.28)'; // เด้งแบบนุ่มนวล

    floatingDiv.innerHTML = `
        <img src="/src/icon/fireplace/christmas-sock (1).png" style="width:25px; height:25px; filter:drop-shadow(0 0 3px gold); margin-right:5px;">
        <span style="color: #FFD700; font-weight: bold; font-size: 20px; text-shadow: 2px 2px 4px rgba(0,0,0,0.5);">+${autoClickRate.toFixed(2)}</span>
    `;

    document.body.appendChild(floatingDiv);

    setTimeout(() => {
        floatingDiv.style.transform = 'translateY(-80px) scale(1.2)';
        floatingDiv.style.opacity = '0';
    }, 50);

    setTimeout(() => { floatingDiv.remove(); }, 1050);
}





/*
//คอลเล็กชั่นelf
const upgradeItems = [
    { id: 1, name: "เอลฟ์ช่วยแพ็ก", cost: 50, rate: 0.1, img: "" },
    { id: 2, name: "กวางเรนเดียร์", cost: 200, rate: 0.5, img: "" },
    { id: 3, name: "รถเลื่อนความเร็วสูง", cost: 1000, rate: 2.0, img: "" },
    { id: 4, name: "รถเลื่อนความเร็วสูง", cost: 1000, rate: 2.0, img: "" },
    { id: 5, name: "รถเลื่อนความเร็วสูง", cost: 1000, rate: 2.0, img: "" },
    { id: 6, name: "รถเลื่อนความเร็วสูง", cost: 1000, rate: 2.0, img: "" },
];
 
function buyUpgrade(itemId) {
    const item = upgradeItems.find(i => i.id === itemId);
    
    if (score >= item.cost) {
        score -= item.cost;
        autoClickRate += item.rate;
        
        // เพิ่มราคาไอเทมขึ้นเรื่อยๆ เพื่อความท้าทาย (เช่น เพิ่ม 15%)
        item.cost = Math.floor(item.cost * 1.15); 
        
        // เช็คเปลี่ยนรูปซานต้า (ถ้า Rate รวมถึงจุดที่กำหนด)
        checkSantaEvolution();
        
        updateDisplay(); // อัปเดต UI ทั้งหมด
        saveGame();
    } else {
        alert("คะแนนไม่พอซื้อ " + item.name);
    }
}
*/

function checkSantaEvolution() {
    const santaImg = document.getElementById('cookie-btn');

    if (autoClickRate >= 1500) {
        santaImg.src = "/src/santa/santa-claus (2).png";
    } else if (autoClickRate >= 1000) {
        santaImg.src = "/src/santa/santa-claus (3).png";
    } else if (autoClickRate >= 800) {
        santaImg.src = "/src/santa/santa-claus (4).png";
    } else if (autoClickRate >= 500) {
        santaImg.src = "/src/santa/santa-claus (5).png";
    } else if (autoClickRate >= 200) {
        santaImg.src = "/src/santa/santa-claus (6).png";
    } else if (autoClickRate >= 150) {
        santaImg.src = "/src/santa/santa-claus (7).png";
    } else if (autoClickRate >= 100) {
        santaImg.src = "/src/santa/santa-claus (8).png";
    } else if (autoClickRate >= 10) {
        santaImg.src = "/src/santa/santa-claus.png";
    }

    saveGame();
}

function renderUpgrades() {
    const container = document.getElementById('upgrade-container');
    container.innerHTML = ''; // ล้างค่าเก่า

    upgradeItems.forEach(item => {
        const btn = document.createElement('button');
        btn.className = "upgrade-btn"; // ใส่ class CSS ที่คุณทำไว้
        btn.innerHTML = `${item.name} <br> ราคา: ${item.cost} (เพิ่ม ${item.rate}/s)`;
        btn.onclick = () => buyUpgrade(item.id);
        container.appendChild(btn);
    });
}









function saveGame() {
    const dataToSave = {
        score: score,
        autoClickRate: autoClickRate,
        // ข้อมูล Fireplace
        fireplaceCost: fireplaceCost,
        fireplaceTotalRate: fireplaceTotalRate,
        hasFireplace: document.getElementById('display-fireplace').innerHTML !== "",
        // ข้อมูล ChristmasTree
        ChristmasTreecost: ChristmasTreecost,
        ChristmasTreeTotalRate: ChristmasTreeTotalRate,
        hasChristmasTree: document.getElementById('display-ChristmasTree').innerHTML !== "",

         // เพิ่ม Table
        TableCost: TableCost,
        TableTotalRate: TableTotalRate,
        hasTable: document.getElementById('display-Table').innerHTML !== "",

        // เพิ่ม Factory
        FactoryCost: FactoryCost,
        FactoryTotalRate: FactoryTotalRate,
        hasFactory: document.getElementById('display-Factory').innerHTML !== ""
    };
    localStorage.setItem('cookieClickerSave', JSON.stringify(dataToSave));
    console.log("บันทึกข้อมูลเรียบร้อย!");
}



const savedData = JSON.parse(localStorage.getItem('cookieClickerSave'));

window.onload = function () {
    const savedData = JSON.parse(localStorage.getItem('cookieClickerSave'));

    if (savedData) {
        // --- 1. โหลดค่าตัวแปรหลัก ---
        score = savedData.score || 0;
        autoClickRate = savedData.autoClickRate || 0;

        // --- 2. โหลดข้อมูล Fireplace ---
        fireplaceCost = savedData.fireplaceCost || 50;
        fireplaceTotalRate = savedData.fireplaceTotalRate || 0;
        if (savedData.hasFireplace) {
            document.getElementById('display-fireplace').innerHTML = `<img class="w-full h-full object-fill block animate-bounce-slow" style="image-rendering: pixelated;" src="/src/bg/39b94e67b72156a364c7271805b25098.gif">`;
            document.getElementById('fireplace-total-rate').textContent = fireplaceTotalRate.toFixed(2);
            document.getElementById('fireplace-cost').textContent = fireplaceCost;
        }

        // --- 3. โหลดข้อมูล ChristmasTree (ส่วนที่คุณต้องการเพิ่ม) ---
        ChristmasTreecost = savedData.ChristmasTreecost || 500;
        ChristmasTreeTotalRate = savedData.ChristmasTreeTotalRate || 0;
        if (savedData.hasChristmasTree) {
            document.getElementById('display-ChristmasTree').innerHTML = `<img class="w-full h-full object-cover animate-fade-in" src="/src/bg/umut-keroglu-2.gif">`;
            // อัปเดตตัวเลขบนปุ่มต้นไม้
            const treeTotalDisp = document.getElementById('ChristmasTree-total-rate');
            const treeCostDisp = document.getElementById('ChristmasTree-cost');
            if (treeTotalDisp) treeTotalDisp.textContent = ChristmasTreeTotalRate.toFixed(2);
            if (treeCostDisp) treeCostDisp.textContent = ChristmasTreecost;
        }

        TableCost = savedData.TableCost || 2000;
        TableTotalRate = savedData.TableTotalRate || 0;
        if (savedData.hasTable) {
            document.getElementById('display-Table').innerHTML = `<img class="w-full h-full object-cover animate-fade-in" src="/src/bg/f2eb858b-049e-4a75-b339-8e5ee5354b9a.jpg">`;
            // เพิ่มการโชว์ตัวเลขบนปุ่มด้วย
            const tableTotalDisp = document.getElementById('Table-total-rate');
            const tableCostDisp = document.getElementById('Table-cost');
            if (tableTotalDisp) tableTotalDisp.textContent = TableTotalRate.toFixed(2);
            if (tableCostDisp) tableCostDisp.textContent = TableCost;
        }

        // --- โหลดข้อมูล Factory ---
        FactoryCost = savedData.FactoryCost || 10000;
        FactoryTotalRate = savedData.FactoryTotalRate || 0;
        if (savedData.hasFactory) {
            document.getElementById('display-Factory').innerHTML = `<img class="w-full h-full object-cover animate-fade-in" src="/src/bg/8edc78199f4533e4c21d04d43dd58785.gif">`;
            // เพิ่มการโชว์ตัวเลขบนปุ่มด้วย
            const factoryTotalDisp = document.getElementById('Factory-total-rate');
            const factoryCostDisp = document.getElementById('Factory-cost');
            if (factoryTotalDisp) factoryTotalDisp.textContent = FactoryTotalRate.toFixed(2);
            if (factoryCostDisp) factoryCostDisp.textContent = FactoryCost;
        }

        // --- 4. อัปเดตหน้าจอทั้งหมด ---
        updateUI();
    }
};




function resetGame() {
    if (confirm("เริ่มเล่นใหม่ใช่ไหม?")) {

        localStorage.removeItem('cookieClickerSave');

        // 2. ป้องกันตัวแปรใน RAM กลับไปเซฟทับ 
        score = 0;
        autoClickRate = 0;

        // 3. รีโหลดหน้าจอทันที
        location.reload();
    }
}

