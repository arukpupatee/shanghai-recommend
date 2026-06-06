(function () {
  'use strict';

  // --- Mobile nav ---
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const open = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // --- Scroll reveal ---
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  // --- Place modal ---
  const placeData = {
    bund: {
      title: 'The Bund',
      body: `<p>The Bund คือพิพิธภัณฑ์สถาปัตยกรรมกลางแจ้งริมแม่น้ำหวงผู่ — แถวอาคารยุโรปกว่า 50 หลังจากยุคเปิดเมืองท่า ผสม Neo-Classical, Baroque, Romanesque และ Art Deco ไฮไลท์เช่น Peace Hotel, HSBC Building และ Customs House ยืนเทียบตึกระฟ้า Lujiazui ฝั่งตรงข้ามได้ในภาพเดียว</p>
<ul class="modal-detail">
  <li><strong>สถาปัตยกรรม:</strong> อาคารยุโรปปลายศตวรรษที่ 19–ต้นศตวรรษที่ 20 · สไตล์ Gothic, Baroque, Neo-Classical, Art Deco</li>
  <li><strong>ค่าเข้า:</strong> ฟรี — เปิด 24 ชม.</li>
  <li><strong>เวลาแนะนำ:</strong> เช้า 08:00–10:00 แสงนุ่ม เห็นรายละเอียดอาคารชัด · 18:30–22:00 ไฟสว่าง วิวตึกสวย</li>
  <li><strong>วิธีไป:</strong> รถไฟใต้ดิน Line 2/10 ลง Nanjing East Road หรือ Yuyuan Garden แล้วเดิน 10–15 นาที</li>
  <li><strong>เคล็ดลับ:</strong> เดินชมจาก Yan'an Road ไปจนถึง Suzhou Creek · เงยมองดูยอดอาคาร Neo-Classical · ลองนั่งเรือข้ามฟากมุมถ่ายรูปสถาปัตยกรรมคู่ skyline</li>
</ul>`,
      img: 'assets/the-bund-night.webp',
      alt: 'แถบอาคารสไตล์ยุโรปริม The Bund เซี่ยงไฮ้ส่องไฟยามค่ำคืน',
    },
    disney: {
      title: 'Disney Land',
      body: `<p>ดิสนีย์แลนด์สาขาเซี่ยงไฮ้ — มี Zootopia แรกของโลก, TRON Lightcycle Power Run และ Enchanted Storybook Castle ที่ใหญ่ที่สุดในเอเชีย</p>
<ul class="modal-detail">
  <li><strong>ค่าเข้า:</strong> ~475–599 หยวน (ตามวัน/ฤดูกาล) · ซื้อผ่านแอปหรือ Klook ล่วงหน้า</li>
  <li><strong>เวลาเปิด:</strong> ประมาณ 08:30–21:30 (เช็กวันไป)</li>
  <li><strong>วิธีไป:</strong> รถไฟ Line 11 ลง Disney Resort แล้วเดินหรือนั่ง shuttle</li>
  <li><strong>เคล็ดลับ:</strong> โหลดแอป Shanghai Disney · เครื่องเล่นยอดฮิตจองคิวในแอปตั้งแต่เช้า · พลุประมาณ 20:30 · ใส่รองเท้าที่เดินสบาย</li>
</ul>`,
      img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Enchanted_Storybook_Castle_of_Shanghai_Disneyland.jpg?width=800',
      alt: 'ปราสาท Enchanted Storybook ที่ Shanghai Disneyland',
    },
    'nanjing-road': {
      title: 'Nanjing Road',
      body: `<p>ถนนช้อปปิ้งระดับตำนาน — ตั้งแต่ห้างสรรพสินค้าแบรนด์เนม ไปจนถึงร้านของฝากและ street food ไฟนีออนสวยยามค่ำคืน</p>
<ul class="modal-detail">
  <li><strong>ค่าเข้า:</strong> ฟรี — เปิดทุกวัน</li>
  <li><strong>เวลาแนะนำ:</strong> 17:00–22:00 ไฟสวย · East Nanjing (ทันสมัย) + West Nanjing (คลาสสิก)</li>
  <li><strong>วิธีไป:</strong> รถไฟ Line 2/10 ลง Nanjing East Road หรือ Nanjing West Road</li>
  <li><strong>เคล็ดลับ:</strong> ลองนั่งรถรางไฟฟ้าเก่าช่วงเย็น · ห้างสรรพสินค้าแห่งแรกของจีนอยู่ที่นี่ · ซื้อลูกอม White Rabbit เป็นของฝากกลับบ้าน</li>
</ul>`,
      img: 'https://commons.wikimedia.org/wiki/Special:FilePath/East_Nanjing_Road_at_night%2C_Shanghai.jpg?width=800',
      alt: 'ถนน Nanjing Road เซี่ยงไฮ้ยามค่ำคืน',
    },
    'north-bund': {
      title: 'North Bund',
      body: `<p>ริมแม่น้ำฝั่งใหม่ที่คนไม่แน่นเท่า The Bund — วิว Lujiazui + สะพาน Yangpu มุมถ่ายรูปสวย บรรยากาศสงบกว่า</p>
<ul class="modal-detail">
  <li><strong>ค่าเข้า:</strong> ฟรี</li>
  <li><strong>เวลาแนะนำ:</strong> 17:00–19:30 ช่วงพระอาทิตย์ตก</li>
  <li><strong>วิธีไป:</strong> รถไฟ Line 12 ลง Tiantong Road หรือ Line 4 ลง Dalian Road</li>
  <li><strong>เคล็ดลับ:</strong> เดินเล่นทางเดินเลียบแม่น้ำยาวๆ · ถ่ายรูปสะพาน Yangpu Bridge ตอนกลางคืน · แวะคาเฟ่ริมน้ำพักก่อนกลับ</li>
</ul>`,
      img: 'assets/north-bund.jpg',
      alt: 'คู่รักเดินถ่ายรูปในสวนริมแม่น้ำ มองเห็นหอไข่มุกและตึกระฟ้า เซี่ยงไฮ้',
    },
    'wukang-building': {
      title: 'Wukang Building',
      body: `<p>ตึกเรือใบสไตล์ Art Deco ปี 1924 ในย่าน French Concession — จุดถ่ายรูปยอดนิยม ถนน Wukang รอบๆ เต็มไปด้วยคาเฟ่และร้านค้า</p>
<ul class="modal-detail">
  <li><strong>ค่าเข้า:</strong> ฟรี (ถ่ายรูปข้างนอก)</li>
  <li><strong>เวลาแนะนำ:</strong> เช้า 08:00–10:00 แสงนุ่ม คนน้อย · เย็นก็สวย</li>
  <li><strong>วิธีไป:</strong> รถไฟ Line 10/11 ลง Jiaotong University · ที่อยู่ 183 Wukang Road, Xuhui</li>
  <li><strong>เคล็ดลับ:</strong> ยืนถ่ายจากฝั่งตรงข้ามที่สี่แยก · เดินต่อไปถนน Anfu หาร้านมื้อสาย · ไม่รบกวนผู้อยู่อาศัย</li>
</ul>`,
      img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Wukang_Mansion_(20191114161507).jpg?width=800',
      alt: 'Wukang Mansion ตึกเรือใบสไตล์เฟรนช์ เซี่ยงไฮ้',
    },
    zhongshuge: {
      title: 'Shanghai Zhongshuge',
      body: `<p>ร้านหนังสือที่ออกแบบโดดเด่น — ชั้นหนังสือกระจกสะท้อน ทางเดินโค้ง และบรรยากาศเงียบสงบ</p>
<ul class="modal-detail">
  <li><strong>ค่าเข้า:</strong> ฟรี (บางสาขาอาจต้องลงทะเบียน)</li>
  <li><strong>เวลาเปิด:</strong> ประมาณ 10:00–22:00 (แต่ละสาขาต่างกัน)</li>
  <li><strong>สาขาแนะนำ:</strong> Bund Finance Center · Harmony Plaza · Columbia Circle</li>
  <li><strong>เคล็ดลับ:</strong> ถ่ายรูปเงียบๆ ไม่รบกวนคนอ่านหนังสือ · แสงในร้านสวยช่วงบ่าย · แวะคาเฟ่ในร้านได้</li>
</ul>`,
      img: 'assets/shanghai-zhongshuge.jpg',
      alt: 'ร้านหนังสือ Zhongshuge ดีไซน์ชั้นหนังสือสะท้อนกระจก',
    },
    'astronomy-museum': {
      title: 'Shanghai Astronomy Museum',
      body: `<p>พิพิธภัณฑ์ดาราศาสตร์รูปทรงโดมที่ใหญ่ที่สุดในโลก — ออกแบบโดย ENNEAD Architects มีโดมจำลองดวงอาทิตย์ ดวงจันทร์ และโลก เหมาะกับผู้สนใจวิทยาศาสตร์และสถาปัตยกรรม</p>
<ul class="modal-detail">
  <li><strong>ค่าเข้า:</strong> ~30 หยวน · จองตั๋วล่วงหน้าผ่านมินิแอปใน WeChat</li>
  <li><strong>เวลาเปิด:</strong> 09:30–16:00 (ปิดวันจันทร์)</li>
  <li><strong>วิธีไป:</strong> รถไฟ Line 16 ลง Dishui Lake แล้วต่อ bus/shuttle (~1–1.5 ชม. จากตัวเมือง)</li>
  <li><strong>เคล็ดลับ:</strong> ไกลจากตัวเมือง — วางแผนเป็นทริปครึ่งวัน · จองตั๋วล่วงหน้าเพราะขายหมดเร็ว · ถ่ายรูปด้านนอกโดมช่วงแสงเย็น (golden hour)</li>
</ul>`,
      img: 'assets/shanghai-astronomy-museum.webp',
      alt: 'โดมจำลองโลกและจักรวาลภายใน Shanghai Astronomy Museum',
    },
    'rei-flower': {
      title: 'REi:Flower coffee bar',
      body: `<p>คาเฟ่ริมน้ำวิวหอไข่มุก — นั่งจิบกาแฟชมสกายไลน์ Lujiazui ริมแม่น้ำหวงผู่ บรรยากาศอบอุ่น มีดอกไม้ประดับทั่วร้าน เมนูกาแฟและของหวานน่ารัก เหมาะพักผ่อนเก็บภาพวิวเมือง</p>
<ul class="modal-detail">
  <li><strong>ราคา:</strong> กาแฟ ~35–55 หยวน</li>
  <li><strong>เวลาเปิด:</strong> ประมาณ 10:00–20:00 (เช็กวันไป)</li>
  <li><strong>วิธีไป:</strong> อยู่ในย่าน French Concession / ใกล้ถนน Wukang — ใช้ Gaode/Baidu Maps ค้นหา "REi:Flower"</li>
  <li><strong>เคล็ดลับ:</strong> นั่งริมหน้าต่างถ่ายรูปสวย · ลองสั่งเมนูลาเต้ซิกเนเจอร์ · ช่วงบ่ายอาจต้องรอที่นั่ง</li>
</ul>`,
      img: 'assets/rei-flower-coffee-bar.jpg',
      alt: 'บรรยากาศ REi:Flower coffee bar คาเฟ่ริมน้ำวิวหอไข่มุก เซี่ยงไฮ้',
    },
    yu: {
      title: 'Yu Garden',
      body: `<p>สวนจีนโบราณอายุกว่า 400 ปี — สะพานหิน ศาลเจ้า บ่อปลา และตลาด Yu Bazaar รอบๆ ขายของฝากกับ street food</p>
<ul class="modal-detail">
  <li><strong>ค่าเข้า:</strong> สวน ~40–50 หยวน · ตลาดรอบนอกเดินฟรี</li>
  <li><strong>เวลาเปิด:</strong> 08:30–17:00</li>
  <li><strong>วิธีไป:</strong> รถไฟ Line 10 ลง Yuyuan Garden · ใกล้ The Bund เดินต่อได้</li>
  <li><strong>เคล็ดลับ:</strong> ไปเช้า 08:30 คนน้อย · ลองกิน xiao long bao แถวนี้ · ระวังร้านของฝากทัวร์ · แต่งชุดจีนมาถ่ายรูปสวย</li>
</ul>`,
      img: 'https://commons.wikimedia.org/wiki/Special:FilePath/2024-Apr_Shanghai_Yu_Yuan_Garden_%E8%B1%AB%E5%9B%AD_-_img_20.jpg?width=800',
      alt: 'สวนจีนโบราณ Yu Garden เซี่ยงไฮ้',
    },
    'greenhouse-garden': {
      title: 'Shanghai Greenhouse Garden',
      body: `<p>เรือนกระจกพืชพรรณใหม่ใน Shanghai Expo Culture Park — 3 โซนธีม (ป่า, ทะเลทราย, ฝน) พืชพรรณเขียวชอุ่ม ถ่ายรูปได้ทุกมุม</p>
<ul class="modal-detail">
  <li><strong>ค่าเข้า:</strong> ~98–128 หยวน · จองล่วงหน้าแนะนำ</li>
  <li><strong>เวลาเปิด:</strong> 09:00–17:00 (เช็กวันไป)</li>
  <li><strong>วิธีไป:</strong> รถไฟ Line 13 ลง Shibo Avenue · อยู่ใน Expo Park, Pudong</li>
  <li><strong>เคล็ดลับ:</strong> ใส่ชุดสีพื้น ถ่ายรูปออกง่าย · ไปวันธรรมดาคนน้อยกว่า · ใช้เวลา 2–3 ชม. · แวะ Shanghai Tower ใกล้ๆ ได้</li>
</ul>`,
      img: 'assets/shanghai-greenhouse-garden.jpg',
      alt: 'เรือนกระจกพืชพรรณเขียวชอุ่ม Shanghai Greenhouse Garden',
    },
  };

  const modal = document.getElementById('place-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const modalImg = document.getElementById('modal-img');
  const modalClose = document.querySelector('.modal-close');

  document.querySelectorAll('.place-card').forEach((card) => {
    const openModal = () => {
      const key = card.dataset.place;
      const data = placeData[key];
      if (!data || !modal) return;
      modalTitle.textContent = data.title;
      modalBody.innerHTML = data.body;
      if (modalImg) {
        modalImg.src = data.img;
        modalImg.alt = data.alt;
      }
      modal.showModal();
    };

    card.addEventListener('click', openModal);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal();
      }
    });
  });

  if (modalClose && modal) {
    modalClose.addEventListener('click', () => modal.close());
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.close();
    });
  }
})();
