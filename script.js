const inputAtk = document.getElementById('atk');
const inputDef = document.getElementById('def');
const inputHp = document.getElementById('hp');
const inputSpeed = document.getElementById('speed');
const inputCriRate = document.getElementById('criRate');
const inputCriDmg = document.getElementById('criDmg');
const inputWeakness = document.getElementById('weakness');
const inputBlock = document.getElementById('block');
const inputDmgReduct = document.getElementById('dmgReduct');
const inputHit = document.getElementById('hit'); 
const inputResistance = document.getElementById('resistance');
const inputNullValue = document.getElementById('valueNull'); 

const imageUploader = document.getElementById('imageUploader');
const readButton = document.getElementById('readButton');
const statusElement = document.getElementById('status');
const calfButton = document.getElementById('calfBtn');
const resetButton = document.getElementById('resetBtn');

const resultdmg = document.getElementById('resultdmg'); 
const resultdmgcri = document.getElementById('resultdmgcri'); 
const resultweak = document.getElementById('resultdmgweak'); 
const resultdmgcriweak = document.getElementById('resultdmgcriweak'); 

const resultEHP = document.getElementById('resultEHP');

const tabs = document.querySelectorAll('.tab-item a');
const tabContents = document.querySelectorAll('.tab-content');

readButton.addEventListener('click', readStatsFromImage);
calfButton.addEventListener('click', calculatefunction);
resetButton.addEventListener('click', resetAllFields);

async function readStatsFromImage() {
    const file = imageUploader.files[0];
    if (!file) {
        statusElement.textContent = 'กรุณาเลือกไฟล์ภาพก่อน';
        return;
    }
    statusElement.textContent = 'กำลังอ่านภาพ... แปปนึ่งน้า';
    try {
        const { data: { text } } = await Tesseract.recognize(file, 'tha+eng');
        statusElement.textContent = 'อัพโหลด stats เส้จ';
        console.log("===== TESSERACT DEBUG OUTPUT =====");
        console.log(text);
        console.log("==================================");

        const extractStat = (pattern) => {
            const match = text.match(pattern);
            if (match && match[1]) {
                let extractedValue = match[1];
                let cleanedValue = extractedValue.replace(/[\s,.]/g, ''); 
                if (cleanedValue) {
                    return cleanedValue;
                }
            }
            return '0';
        };

        inputAtk.value = extractStat(/พลังโจมตีกายภาพ\s*([\d,.\s]+)/);
        inputDef.value = extractStat(/พ[ลผ]ังป้องกัน\s*([\d,.\s]+)/);
        inputHp.value = extractStat(/HP\s*([\d,.\s]+)/);
        inputSpeed.value = extractStat(/ความเร็วโจมตี\s*([\d,.\s]+)/);
        inputCriRate.value = extractStat(/อัต[ร5s]าคริติคอล\s*([\d,.\s]+)%?/);
        inputCriDmg.value = extractStat(/ความเสียหายคริติคอล\s*([\d,.\s]+)%?/);
        inputWeakness.value = extractStat(/อัต[ร5s]าโจมตีจุดอ่อน\s*([\d,.\s]+)%?/);
        inputBlock.value = extractStat(/อั[ตร๓5s]าบล็อก\s*([\d,.\s]+)%?/);
        inputDmgReduct.value = extractStat(/ลดความเสียหายที่ได้รับ\s*([\d,.\s]+)%?/);
        inputHit.value = extractStat(/ผลเข้าเป้า\s*([\d,.\s]+)%?/);
        inputResistance.value = extractStat(/ต้านทานผล\s*([\d,.\s]+)%?/); 
        statusElement.textContent = 'สเตตัสมาแล้วจร้าาพี่จ๋า';

    } catch (err) {
        console.error(err);
        statusElement.textContent = 'เกิดข้อผิดพลาดในการอ่านภาพ';
    }
}

function calculatefunction() {
    const val1String = inputAtk.value;
    const val2String = inputDef.value;
    const val3String = inputHp.value;
    const val4String = inputSpeed.value;
    const val5String = inputCriRate.value;
    const val6String = inputCriDmg.value;
    const val7String = inputWeakness.value;
    const val8String = inputBlock.value;
    const val9String = inputDmgReduct.value;
    const val10String = inputHit.value;
    const val11String = inputResistance.value;

    const vatk = parseFloat(val1String);
    const vdef = parseFloat(val2String);
    const vhp = parseFloat(val3String);
    const vspeed = parseFloat(val4String);
    const vcri = parseFloat(val5String);
    const vcrirate = parseFloat(val6String);
    const vweak = parseFloat(val7String);
    const vblock = parseFloat(val8String);
    const vreduct = parseFloat(val9String);
    const vhit = parseFloat(val10String);
    const vresis = parseFloat(val11String);

    if (isNaN(vatk) || isNaN(vdef) || isNaN(vhp) || isNaN(vspeed) || isNaN(vcri) || isNaN(vcrirate)
        || isNaN(vweak) || isNaN(vblock) || isNaN(vreduct) || isNaN(vhit) || isNaN(vresis)) {
        
        resultdmg.textContent = 'try (มีค่าบางอย่างไม่ใช่ตัวเลข)';
    } else {
        
        const dmgcri = (vatk * (vcri / 100));
        const dmgweak = (vatk * 1.3);
        const dmgcriweak = (vatk * (vcri / 100)) + (vatk * 1.3);
        
        resultdmg.textContent = 'Damage : ' + vatk.toFixed(2);
        resultdmgcri.textContent = 'Damage Cri : ' + dmgcri.toFixed(2);
        resultweak.textContent = 'Damage Weakness : ' + dmgweak.toFixed(2);
        resultdmgcriweak.textContent = 'Damage Cri + Weakness : ' + dmgcriweak.toFixed(2);
    }
}

function resetAllFields() {
    inputAtk.value = '';
    inputDef.value = '';
    inputHp.value = '';
    inputSpeed.value = '';
    inputCriRate.value = '';
    inputCriDmg.value = '';
    inputWeakness.value = '';
    inputBlock.value = '';
    inputDmgReduct.value = '';
    inputHit.value = '';
    inputResistance.value = '';

    resultdmg.textContent = '';
    resultdmgcri.textContent = '';
    resultweak.textContent = '';
    resultdmgcriweak.textContent = '';
    
    if(resultEHP) {
        resultEHP.textContent = '';
    }
    
    imageUploader.value = null;
    statusElement.textContent = 'อันไหนอ่านค่าไม่ขึ้นให้ใส่ค่าเองได้เลยจร้ะ';
}

tabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
        e.preventDefault();
        
        const targetId = tab.getAttribute('data-tab-target');
        if (!targetId) return;

        const targetContent = document.querySelector(targetId);
        if (!targetContent) return;

        tabs.forEach(t => t.parentElement.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));
        
        tab.parentElement.classList.add('active');
        targetContent.classList.add('active');
    });
});