const products = [
    {
        id: 1,
        name: "สมุดปกแข็ง A4 (80 แผ่น)",
        description: "สมุดบันทึกสันห่วงคุณภาพเยี่ยม ขนาด A4 เหมาะสำหรับนักเรียนนักศึกษาและงานออฟฟิศ ปกแข็งป้องกันการชำรุดของเนื้อกระดาษภายใน มี 80 แผ่น กระดาษถนอมสายตา เขียนลื่น ไม่ซึม",
        price: 85.00,
        image: "https://cwdofficesupply.com/upload-img/product/paper/0111/0111-0905521.jpg",
    },
    {
        id: 2,
        name: "ชุดปากกาสีพาสเทล (12 แท่ง)",
        description: "เซ็ตปากกาเจลสีพาสเทล 12 สี สดใสน่ารัก หัวปากกาขนาด 0.5 มม. เขียนลื่น หมึกกันน้ำ แห้งเร็ว ไม่เปื้อนมือ เหมาะสำหรับจดโน้ต เน้นข้อความ หรือสร้างสรรค์งานศิลปะ",
        price: 159.00,
        image: "https://cf.shopee.co.th/file/1d604d46e05305cbc1cf1b2607b3318a", // เปลี่ยนรูปภาพ: ชุดปากกาสีสัน
    },
    {
        id: 3,
        name: "ดินสอกด 0.5 มม. รุ่น Ergonomic",
        description: "ดินสอกดพรีเมียม ขนาด 0.5 มม. ด้ามจับยางออกแบบตามหลักสรีรศาสตร์ ช่วยลดความเมื่อยล้าจากการเขียนนานๆ น้ำหนักเบา ทนทาน มาพร้อมยางลบในตัว",
        price: 120.00,
        image: "https://inwfile.com/s-cp/yoisq7.jpg",
    },
    {
        id: 4,
        name: "ไม้บรรทัดเหล็ก (30 ซม.)",
        description: "ไม้บรรทัดสแตนเลสสตีลยาว 30 ซม. คุณภาพสูง ทนทานต่อการใช้งานหนัก ไม่เป็นสนิม ขอบเรียบคมชัด อ่านค่าได้แม่นยำ เหมาะสำหรับงานวัดและขีดเส้นทุกประเภท",
        price: 45.00,
        image: "https://easternpioneer.com/wp-content/uploads/8850892046882.1.1-2-scaled.jpg", // เปลี่ยนรูปภาพ: ไม้บรรทัด
    },
    {
        id: 5,
        name: "กระเป๋าดินสอผ้าใบ Canvas",
        description: "กระเป๋าดินสอทรงสี่เหลี่ยมผืนผ้า ดีไซน์มินิมอล ทำจากผ้าใบ Canvas หนา ทนทาน เปิด-ปิดด้วยซิปโลหะแข็งแรง เก็บเครื่องเขียนได้มากถึง 30 ชิ้น พกพาสะดวก",
        price: 199.00,
        image: "https://down-th.img.susercontent.com/file/sg-11134201-22120-2buyl30wcqlv29_tn.webp",
    },
    {
        id: 6,
        name: "ยางลบดินสอไร้รอย",
        description: "ยางลบก้อนคุณภาพสูง ลบสะอาดหมดจด ไม่ทิ้งคราบดำหรือขุยบนกระดาษ ปลอดภัยไร้สารพิษ เหมาะสำหรับนักเรียนและนักออกแบบ",
        price: 25.00,
        image: "https://www.janivisoffice.co.th/wp-content/uploads/2022/01/%E0%B8%A2%E0%B8%B2%E0%B8%87%E0%B8%A5%E0%B8%9Astaedtler-exam-dust-free1.jpg", // เปลี่ยนรูปภาพ: ยางลบหลายสี
    },
    {
        id: 7,
        name: "กรรไกรด้ามจับนุ่ม",
        description: "กรรไกรสแตนเลสสตีลขนาด 6 นิ้ว ด้ามจับหุ้มยางนุ่มพิเศษ ช่วยให้จับกระชับมือและลดแรงกด ตัดกระดาษ, ผ้า, หรือวัสดุบางๆ ได้อย่างง่ายดาย",
        price: 75.00,
        image: "https://mcgrocer.com/cdn/shop/files/sabatier-professional-soft-grip-kitchen-scissor-22cm-41786822951150.jpg?v=1746351281", // เปลี่ยนรูปภาพ: กรรไกร
    },
    {
        id: 8,
        name: "เครื่องคิดเลขวิทยาศาสตร์ Casio FX-991EX",
        description: "เครื่องคิดเลขวิทยาศาสตร์ยอดนิยม Casio FX-991EX พร้อมฟังก์ชันการคำนวณ 552 รูปแบบ หน้าจอแสดงผล Natural V.P.A.M. เหมาะสำหรับทุกการสอบ",
        price: 690.00,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZr_3AjL-CIjdcReQkTh01hGVdjuOZtOKmWw&s",
    },
    {
        id: 9,
        name: "โพสต์อิท (Post-it) คละสี",
        description: "กระดาษโน้ตกาวในตัว 3x3 นิ้ว 5 สีสดใส (เหลือง, ชมพู, เขียว, ฟ้า, ส้ม) เนื้อกาวแน่น ติดทน ลอกออกง่าย ไม่ทิ้งคราบกาว เหมาะสำหรับจดเตือนความจำ",
        price: 99.00,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRm0qucGFwYTsPoIO8wh17P7GIzpsEpP12u0w&s",
    },
    {
        id: 10,
        name: "แฟ้มพลาสติก 2 ห่วง",
        description: "แฟ้มพลาสติกขนาด A4 ชนิด 2 ห่วง โครงสร้างแข็งแรงทนทาน กันน้ำ กันรอยขีดข่วน เหมาะสำหรับจัดเก็บเอกสารและรายงานให้เป็นระเบียบ",
        price: 55.00,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkVT1rhRKtiO9UTzWicOMWKUmcbJx_2Nz9cQ&s",
    },
    {
        id: 11,
        name: "ชุดสีไม้ระบายน้ำ (24 สี)",
        description: "สีไม้คุณภาพเยี่ยม 24 สี สามารถระบายได้ทั้งแบบสีไม้ปกติและระบายน้ำสร้างเอฟเฟกต์สีน้ำได้ มาพร้อมพู่กันและกบเหลาดินสอในชุด",
        price: 299.00,
        image: "https://cf.shopee.co.th/file/daaa4a24e3ecfaeface19354a142a857",
    },
    {
        id: 12,
        name: "แผ่นรองเขียนขนาด A3",
        description: "แผ่นรองเขียนพลาสติกคุณภาพสูง ขนาด A3 พร้อมคลิปหนีบโลหะแข็งแรง เหมาะสำหรับงานเขียนแบบ, สเก็ตช์ภาพ หรือใช้เป็นที่รองเขียนนอกสถานที่",
        price: 180.00,
        image: "https://image.makewebcdn.com/makeweb/m_1920x0/hMIgeRhsD/CHRW1/CHRW1_All_Layer2_SH_Brown_Brown.jpg",
    },
    {
        id: 13,
        name: "ปากกาไฮไลท์ 5 สี Neon",
        description: "ปากกาเน้นข้อความสีนีออนสะท้อนแสง 5 แท่ง (เหลือง, เขียว, ชมพู, ส้ม, ฟ้า) หัวตัด สามารถขีดได้ทั้งเส้นหนาและเส้นบาง หมึกสดใส ติดทนนาน",
        price: 65.00,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQb6bcw_amjrX0Q5UqSm7daU_7r-mxiHzsG_Q&s",
    },
    {
        id: 14,
        name: "กระดาษถ่ายเอกสาร A4 (500 แผ่น)",
        description: "กระดาษถ่ายเอกสารขนาด A4 หนา 80 แกรม บรรจุ 500 แผ่น/รีม เนื้อกระดาษขาวสะอาด พิมพ์ได้สองหน้าอย่างมีประสิทธิภาพ ไม่ติดเครื่องพิมพ์",
        price: 135.00,
        image: "https://pim-cdn0.ofm.co.th/products/original/5007911.jpg?v=20250912&x-image-process=image/format,webp",
    },
    {
        id: 15,
        name: "เทปใสพร้อมแท่นตัด",
        description: "เทปใสคุณภาพดี ขนาด 18 มม. x 33 ม. มาพร้อมแท่นตัดดีไซน์มินิมอล ใช้งานง่าย สะดวกในการพกพาและจัดเก็บ เหมาะสำหรับงานเอกสารทั่วไป",
        price: 35.00,
        image: "https://webassets.lyreco.com/products/353/727/2353727.jpg?checksum=452624980&width=430&shape=square",
    },
    {
        id: 16,
        name: "กาวแท่งชนิดแห้งเร็ว",
        description: "กาวแท่งขนาด 21 กรัม ปลอดสารพิษ ไร้กลิ่น แห้งเร็ว ไม่ทิ้งคราบ เหมาะสำหรับงานประดิษฐ์ งานกระดาษ หรือซ่อมแซมวัสดุต่างๆ",
        price: 30.00,
        image: "https://officeaceshop.com/wp-content/uploads/2019/06/60c498bb25f70f1ffc84c0c9ba706702.jpg",
    },
    {
        id: 17,
        name: "วงเวียนพลาสติกอย่างดี",
        description: "วงเวียนพลาสติกคุณภาพสูง พร้อมกล่องเก็บพกพาสะดวก สำหรับวาดวงกลมและส่วนโค้งได้อย่างแม่นยำ เหมาะสำหรับวิชาเรขาคณิตและงานศิลปะ",
        price: 90.00,
        image: "https://th-test-11.slatic.net/p/3dceb1a1b8b34f75c9e20fe5bf21c1f6.jpg", // เปลี่ยนรูปภาพ: วงเวียน
    },
    {
        id: 18,
        name: "สมุดวาดภาพปกดำ A5",
        description: "สมุดสเก็ตช์ปกสีดำ ขนาด A5 กระดาษหนา 100 แกรม จำนวน 50 แผ่น เหมาะสำหรับงานสเก็ตช์ดินสอ, ปากกา, สีไม้ หรือใช้เป็นสมุดไอเดียสร้างสรรค์",
        price: 110.00,
        image: "https://www.unionplusonline.com/image/cache/data/product/8850944610153-800x800.jpg",
    },
    {
        id: 19,
        name: "ชุดปากกาไวท์บอร์ด 4 สี",
        description: "ชุดปากกาไวท์บอร์ด 4 สี (ดำ, แดง, น้ำเงิน, เขียว) หมึกเขียนลื่น สีสด แห้งเร็ว ไม่มีกลิ่นฉุน ลบออกง่าย ไม่ทิ้งคราบ เหมาะสำหรับกระดานไวท์บอร์ดทุกประเภท",
        price: 145.00,
        image: "https://down-th.img.susercontent.com/file/d7d955b5d53688dbf967ffcc02854dca",
    },
    {
        id: 20,
        name: "ที่เย็บกระดาษขนาดเล็ก",
        description: "ที่เย็บกระดาษขนาดกะทัดรัด พกพาสะดวก ดีไซน์น่ารัก ใช้งานง่าย เย็บกระดาษได้สูงสุด 12 แผ่น เหมาะสำหรับนักเรียน นักศึกษา และงานเอกสารขนาดเล็ก",
        price: 160.00,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRguTjhGJAMGt-qqgx2BlX-nyLdTZ1_pl4Axg&s", // เปลี่ยนรูปภาพ: ที่เย็บกระดาษ
    },
];

export default products;