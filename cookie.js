


const cookieBtn = document.getElementById('cookie-btn');

cookieBtn.addEventListener('click', () => {


    score++;
    //ตัวเพิ่มscore เมื่อคลิก
    const scoreDisplay = document.getElementById('score-autotext');
    if (scoreDisplay) {
        scoreDisplay.innerText = score.toFixed(2);
    }


    //  ลบคลาสออกก่อน (เผื่อกดรัวๆ จะได้ Reset animation ได้)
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
    icon.style.width = '20px'; // ปรับขนาดรูปตามต้องการ
    icon.style.height = '20px';
    icon.style.marginRight = '8px'; // ระยะห่างระหว่างรูปกับตัวเลข
    icon.style.boxShadow = 'white'
    icon.style.filter = 'drop-shadow(0px 0px 3px rgba(226, 225, 225, 0.8))';

    // 3. สร้างตัวเลข +1
    const text = document.createElement('span');
    text.innerText = '+1';
    text.style.fontWeight = 'bold';

    // 4. ตั้งค่าสไตล์ให้กล่อง ScorePop (จัดให้รูปกับเลขอยู่บรรทัดเดียวกัน)
    scorePop.style.display = 'flex';
    scorePop.style.alignItems = 'center';
    scorePop.style.position = 'absolute';

    scorePop.style.color = 'black';
    scorePop.style.fontWeight = 'bold';
    scorePop.style.zIndex = '9999';
    scorePop.style.pointerEvents = 'none';

    // 5. ประกอบร่าง: เอา icon และ text ใส่เข้าไปใน scorePop

    scorePop.appendChild(text);
    scorePop.appendChild(icon);

    // 6. เอาขึ้นหน้าจอ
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
        updateUI()
    }
}, 1000); // ทำงานทุกๆ 1 วินาที


// ฟังก์ชันรวมสำหรับอัปเดตหน้าจอ
function updateUI() {
    scoreDisplay.textContent = score.toFixed(2);
    autoRateDisplay.textContent = ` ${autoClickRate.toFixed(2)}`;
    checkSantaEvolution();
    saveGame();
}





//ส่วนนี้เมื่อซื้อ
// --- ฟังก์ชัน 1: บ้าน (Slot บนสุด) ---
function buyfireplace() {
    const cost = 50;
    if (score >= cost) {
        score -= cost;
        autoClickRate += 1.0; // เพิ่มน้อยหน่อย
        
        // ใส่รูปเข้ากล่องที่ 1
        const slot = document.getElementById('display-fireplace');
        slot.innerHTML = `<img class="w-full h-full object-fill block" style="image-rendering: pixelated;" src="/src/bg/39b94e67b72156a364c7271805b25098.gif">`;
        
        updateUI();
    }
}

// --- ฟังก์ชัน 2: โรงงาน (Slot ที่ 2) ---
function buyChristmasTree() {
    const cost = 500;
    if (score >= cost) {
        score -= cost;
        autoClickRate += 10.0; // เพิ่มปานกลาง
        
        // ใส่รูปเข้ากล่องที่ 2
        const slot = document.getElementById('display-ChristmasTree');
        slot.innerHTML = `<img class="w-full h-full object-cover animate-fade-in" src="/src/bg/umut-keroglu-2.gif">`;
        
        updateUI();
    }
}

// --- ฟังก์ชัน 3: เหมือง (Slot ที่ 3) ---
function buyTable() {
    const cost = 2000;
    if (score >= cost) {
        score -= cost;
        autoClickRate += 50.0; // เพิ่มเยอะ
        
        const slot = document.getElementById('display-Table');
        slot.innerHTML = `<img class="w-full h-full object-cover animate-fade-in" src="/src/bg/f2eb858b-049e-4a75-b339-8e5ee5354b9a.jpg">`;
        
        updateUI();
    }
}

// --- ฟังก์ชัน 4: วิหาร (Slot ล่างสุด) ---
function buyFactory() {
    const cost = 10000;
    if (score >= cost) {
        score -= cost;
        autoClickRate += 200.0; // ระดับเทพ
        
        const slot = document.getElementById('display-Factory');
        slot.innerHTML = `<img class="w-full h-full object-cover animate-fade-in" src="/src/bg/8edc78199f4533e4c21d04d43dd58785.gif">`;
        
        updateUI();
    }
}





/*
//คอลเล็กชั่นelf
const upgradeItems = [
    { id: 1, name: "เอลฟ์ช่วยแพ็ก", cost: 50, rate: 0.1, img: "/src/santa/santa-claus (2).png" },
    { id: 2, name: "กวางเรนเดียร์", cost: 200, rate: 0.5, img: "/src/santa/santa-claus (3).png" },
    { id: 3, name: "รถเลื่อนความเร็วสูง", cost: 1000, rate: 2.0, img: "/src/santa/santa-claus (4).png" },
    { id: 4, name: "รถเลื่อนความเร็วสูง", cost: 1000, rate: 2.0, img: "/src/santa/santa-claus (4).png" },
    { id: 5, name: "รถเลื่อนความเร็วสูง", cost: 1000, rate: 2.0, img: "/src/santa/santa-claus (4).png" },
    { id: 6, name: "รถเลื่อนความเร็วสูง", cost: 1000, rate: 2.0, img: "/src/santa/santa-claus (4).png" },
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
    
    if (autoClickRate >= 100) {
        santaImg.src = "/src/santa/santa-claus (2).png";
    } else if (autoClickRate >= 50) {
        santaImg.src = "/src/santa/santa-claus (3).png";
    } else if (autoClickRate >= 10) {
        santaImg.src = "/src/santa/santa-claus (4).png";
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








//save
const savedData = JSON.parse(localStorage.getItem('cookieClickerSave'));

if (savedData) {
    score = savedData.score;
    autoClickRate = savedData.autoClickRate;
    // สั่งให้อัปเดตตัวเลขบนหน้าจอทันทีที่โหลดเสร็จ
    scoreDisplay.textContent = score.toFixed(2);
    if(autoRateDisplay) autoRateDisplay.textContent = `ต่อวินาที: ${autoClickRate.toFixed(2)}`;
}


///load
setInterval(() => {
    const dataToSave = {
        score: score,
        autoClickRate: autoClickRate
    };
    // บันทึกลงเครื่องโดยใช้ชื่อ cookieClickerSave
    localStorage.setItem('cookieClickerSave', JSON.stringify(dataToSave));
    console.log("Game Saved!");
}, 5000); // บันทึกทุก 5 วินาที