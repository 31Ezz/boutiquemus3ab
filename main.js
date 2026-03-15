const CONFIG ={
    phone: "0926606230",
    imagesPath: "images/"
};
const STORE_DATA= [
    {
        categoryName: "نساء",
        categoryID: "women",
        icon: "",
        products: [
            {
                name:"تياب توتل" ,
                img: "w1.webp"
            },
            {
                name:"عباية فخامة" ,
                img: "w2.webp"
            },
            {
                name:"عباية شبابية",
                img: "w3.webp"
            },
            {
                name:"جلباب منزلي" ,
                img: "w4.webp"
            },
            {
                name:"توب توتل فاخر" ,
                img: "w5.webp"
            },
            
            {
                name:"بجامة حمالات" ,
                img: "w6.webp"
            },
            {
                name:"تياب هزاز انجليزي" ,
                img: "w7.webp"
            },
            {
                name:"بجامة منزلية" ,
                img: "w8.webp"
            },
            {
                name:"فستان بنات" ,
                img: "w9.webp"
            },
            {
                name:"طرحة سادة" ,
                img: "w10.webp"
            },
            {
                name:"جلباب هزاز" ,
                img: "w11.webp"
            },
            {
                name:"جلباب منزلي" ,
                img: "w12.webp"
            },
            {
                name:"جلباب هزاز" ,
                img: "w13.webp"
            },
            {
                name:"طرحة ملونة أشكال" ,
                img: "w14.jpg"
            },
            {
                name:"فستان جودة سعودية" ,
                img: "w15.webp"
            },
            {
                name:"بجامة كت(Cut)" ,
                img: "w16.webp"
            },
            {
                name:"فستان هزاز" ,
                img: "w17.webp"
            },
        ]
    },
    {
         categoryName: "أطفال",
        categoryID: "kids",
        icon: "",
        products: [
               {
                name:" تيشرت بنات " ,
                img: "k1.webp"
            },
               {
                name:" بجامة سعودية" ,
                img: "k2.webp"
            },
             
               {
                name:" بجامة الرجفة" ,
                img: "k4.webp"
            },
               {
                name:"قميص صبياني" ,
                img: "k5.webp"
            },
               {
                name:"بنطلون صبياني" ,
                img: "k6.webp"
            },
               {
                name:"تيشيرت صبياني" ,
                img: "k7.webp"
            },
               {
                name:"تيشيرت بنات" ,
                img: "k8.webp"
            },
               {
                name:" بنطلون بنات-جينز" ,
                img: "k9.webp"
            },
               {
                name:"بجامة أطفالي" ,
                img: "k10.webp"
            },
               {
                name:" بجامة رجفة" ,
                img: "k11.webp"
            },
               {
                name:"بنطلون صبياني" ,
                img: "k12.webp"
            },
               {
                name:"تيشيرت صبياني" ,
                img: "k13.webp"
            },
               {
                name:"تيشيرت صبياني" ,
                img: "k14.webp"
            },
               {
                name:"بنطلون جينز-بنات" ,
                img: "k15.webp"
            },
            
               {
                name:"تيشيرت بنات" ,
                img: "k16.webp"
            },
               {
                name:"تيشيرت أطفالي" ,
                img: "k18.webp"
            },
               {
                name:" بجامة صبياني" ,
                img: "k19.webp"
            },
               {
                name:" بجامة أطفالي-بنات" ,
                img: "k20.webp"
            },
            {
                name:"تيشيرت بنات",
                img: "k23.webp"
            },
            {
                name: "جينز بنات",
                img: "k24.webp"
            }
        
               
        ]
    },
    {
        categoryName: "أحذية",
        categoryID: "shoes",
        icon: "",
        products: [
            {
                name:" شبشب لبانة",
                img:"s1.webp"
            },
            {
                name:"كروكس طبي",
                img:"s2.webp"
            },
            {
                name:"كروكس طبي",
                img:"s3.webp"
            },
            {
                name:"شحاطة عالية ",
                img:"s4.webp"
            },
            {
                name:"لبانة أطفالي ",
                img:"s5.webp"
            },
            {
                name:"أطفالية-نسائية ",
                img:"s6.webp"
            },
            {
                name:"كروكس طبي",
                img:"s7.webp"
            },
            {
                name:"شبشب لبانة ",
                img:"s8.webp"
            },
            {
                name:"شحاطات طبية ",
                img:"s9.webp"
            },
        ]
    },
    {
        categoryName: "مستحضرات",
        categoryID: "cosmetics",
        icon: "",
        products: [
            {
                name:"كريتون ",
                img:"c1.webp"
            },
            {
                name:" كريم هس",
                img:"c2.webp"
            },
            {
                name:" جلسرين معطر",
                img:"c3.webp"
            },
            {
                name:" نيفيا",
                img:"c4.webp"
            },
            {
                name:" كوكديرما",
                img:"c5.webp"
            },
            {
                name:" هير دوو",
                img:"c6.webp"
            },
            {
                name:"زبدة الليمون",
                img:"c7.webp"
            },
            {
                name:" بابايا",
                img:"c8.webp"
            },
            {
                name:" شاور جل",
                img:"c9.webp"
            },
            {
                name:" فايتمين سي",
                img:"c10.webp"
            },
            {
                name:" زيت اللوز",
                img:"c11.webp"
            },
            {
                name:" صفار البيض",
                img:"c12.webp"
            },
            {
                name:" M 3",
                img:"c13.webp"
            },
           
        ]
    },
];

const grid= document.getElementById('products-grid');
const nav = document.getElementById('tabs-nav');
function displayCategory(categoryID){
    grid.innerHTML= "";
    const category = STORE_DATA.find(item => item.categoryID === categoryID);
    
    category.products.forEach((prod, index) =>{
        const waLink = `https://wa.me/${CONFIG.phone}?text=${encodeURIComponent('مرحبا مصعب أريد طلب: ' + prod.name)}`;
        const card = document.createElement('div');
        card.className = 'card';
        card.style.animationDelay = `${index*0.1}s`;
        

        card.innerHTML = `
                   <div class="img-container">
                        <img src="${CONFIG.imagesPath}${category.categoryID}/${prod.img}" onerror="this.src='https://via.placeholder.com/400×500?text=Product'">
                    </div>
                    <p class="prod-name">${prod.name}</p>
                    <a href="${waLink}" target="_blank"> <i class="fab fa-whatsapp"></i>  أطلب الآن</a>
                    `;
                    grid.appendChild(card); 
    });
    window.scrollTo({
        top: 400,
        behavior: 'smooth'
    });
}
function initApp(){
    STORE_DATA.forEach((section, index) =>{
        const tab = document.createElement('div');
        tab.className =`tab-card ${index ===0? 'active' : ''}`;
        tab.innerHTML = `<span> ${section.icon} </span><p> ${section.categoryName}</p>`;
        
        tab.onclick = function(){
            document.querySelectorAll('.tab-card').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            displayCategory(section.categoryID);
        };
        nav.appendChild(tab);
    });
    /****************************************/ 
    displayCategory(STORE_DATA[0].categoryID);
}
window.onload = initApp;