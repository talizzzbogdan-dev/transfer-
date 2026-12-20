const A='assets/';
const cars={
 v:{name:'Mercedes-Benz V-Class',label:'Mercedes-Benz V-Class',class:'Premium Business Van',img:'vclass-light.webp',short:'Пространство для поездки с семьёй, коллегами и багажом.',description:'Комфортный бизнес-вэн для совместных поездок, трансферов в аэропорт и дальних маршрутов. Просторный пассажирский салон позволяет удобно разместиться и провести время в дороге.',features:['Просторный пассажирский салон','Подходит для поездок с багажом','Индивидуальный маршрут'],capacity:'Вместимость уточняется'},
 s:{name:'Mercedes-Benz S-Class',model:'W222',label:'Mercedes-Benz S-Class W222',class:'Executive Class',img:'sclass-light.webp',short:'Сдержанная роскошь для персональных и деловых поездок.',description:'Представительский седан для персональных трансферов и деловых встреч. Подходит для ситуаций, когда важны спокойствие, приватность и внимание к деталям.',features:['Представительский формат','Комфорт заднего ряда','Для персональных и деловых поездок'],capacity:'Вместимость уточняется'}
};
const services=[
 {id:'airport',title:'Трансферы в аэропорт',img:'airport-light.webp',description:'Из дома, отеля или офиса — к вашему рейсу. Встреча по прилёте и поездка до места назначения.',type:'Трансфер',detail:'Укажите аэропорт, номер рейса и адрес назначения. Время встречи и условия ожидания согласуем до поездки.'},
 {id:'business',title:'Деловые поездки',img:'interior-light.webp',description:'Встречи, переговоры и деловые мероприятия. Транспорт, который вписывается в ваш график.',type:'Трансфер',detail:'Сообщите маршрут, точки остановок и время встреч — подберём автомобиль и формат сопровождения.'},
 {id:'intercity',title:'Междугородние поездки',img:'road-light.webp',description:'Персональный маршрут между городами без привязки к расписанию общественного транспорта.',type:'Межгород',detail:'Обсудим пункты отправления и назначения, промежуточные остановки и количество пассажиров.'},
 {id:'international',title:'Международные трансферы',img:'road-light.webp',description:'Индивидуальные поездки за пределы страны по предварительному согласованию.',type:'Межгород',detail:'Доступность маршрута, требования к документам и условия пересечения границы уточняются перед подтверждением.'},
 {id:'chauffeur',title:'Персональный водитель',img:'hotel-light.webp',description:'Автомобиль с водителем в вашем распоряжении на согласованное время.',type:'Водитель на день',detail:'Укажите желаемую длительность, первый адрес и план поездок в течение дня.'},
 {id:'events',title:'Сопровождение мероприятий',img:'sclass-light.webp',description:'Транспорт для гостей, частных событий и важных встреч по индивидуальному плану.',type:'Водитель на день',detail:'Согласуем количество пассажиров, точки подачи, временные интервалы и подходящий формат транспорта.'}
];
const page=document.body.dataset.page||'home';
const params=new URLSearchParams(location.search);
const nav=[['services','Услуги','services.html'],['fleet','Автопарк','fleet.html'],['business','Для бизнеса','business.html'],['about','О VANTIER','about.html'],['contacts','Контакты','contacts.html']];
const phoneDisplay='+375 (29) 385-77-70',phoneURL='tel:+375293857770';
const phoneLink='<a class="phone-link" href="'+phoneURL+'">'+phoneDisplay+'</a>';
const businessDetails='ИП Зятиков Сергей Леонидович · Рег. № 193320050 · 02.10.2019';
const brand='<a class="brand" href="index.html" aria-label="VANTIER — главная"><img src="assets/logo.webp" alt="VANTIER"></a>';
const bookURL=(type='Трансфер',car='any',extra='')=>'booking.html?'+new URLSearchParams({type,car,service:extra}).toString();
const image=(f,alt,attrs='')=>'<img src="'+A+f+'" alt="'+alt+'" '+attrs+'>';
const header=()=>'<header class="header"><div class="shell header-inner">'+brand+'<button class="menu-toggle" aria-expanded="false" aria-controls="main-nav"><span class="menu-icon" aria-hidden="true"></span><span>Меню</span></button><nav class="nav" id="main-nav" aria-label="Основное меню">'+nav.map(([key,title,href])=>'<a href="'+href+'" class="'+(page===key||(page==='car'&&key==='fleet'||page==='service'&&key==='services')?'active':'')+'"'+(page===key?' aria-current="page"':'')+'>'+title+'</a>').join('')+'<a href="'+phoneURL+'" class="nav-phone">'+phoneDisplay+'</a><a class="nav-book" href="'+(page==='home'?'#booking':'booking.html')+'">Заказать поездку</a></nav></div></header>';
const footer=()=>'<footer class="footer"><div class="shell"><div class="footer-grid"><div>'+brand+'<p>Персональные и деловые поездки.<br>Дорога. В вашем ритме.</p>'+phoneLink+'</div><div><h3>VANTIER</h3><nav><a href="services.html">Услуги</a><a href="fleet.html">Автопарк</a><a href="business.html">Для бизнеса</a><a href="about.html">О сервисе</a></nav></div><div><h3>Поездка</h3><nav><a href="booking.html">Бронирование</a><a href="contacts.html">Контакты</a></nav></div></div><div class="footer-bottom"><span>© VANTIER, 2026</span><span>'+businessDetails+'</span><span>Фотографии иллюстративные</span></div></div></footer>';
function heading(title,subtitle,breadcrumb=''){return '<section class="page-heading shell"><div class="breadcrumbs"><a href="index.html">Главная</a><span> / </span>'+breadcrumb+'<span>'+title+'</span></div><h1>'+title+'</h1><p>'+subtitle+'</p></section>'}
function serviceCard(s){return '<article class="service-card"><a class="service-image" href="service.html?id='+s.id+'" aria-label="'+s.title+'">'+image(s.img,s.title,'loading="lazy"')+'</a><div class="card-body"><h3><a href="service.html?id='+s.id+'">'+s.title+'</a></h3><p>'+s.description+'</p><div class="service-actions"><a class="text-link" href="service.html?id='+s.id+'" aria-label="Подробнее: '+s.title+'">Подробнее</a><a class="button small secondary" href="'+bookURL(s.type,'any',s.title)+'" aria-label="Заказать: '+s.title+'">Заказать</a></div></div></article>'}
function fleetCard(id){let c=cars[id];return '<article class="car-card">'+image(c.img,c.label,'loading="lazy"')+'<div class="card-body"><span class="class-name">'+c.class+'</span><h3>'+c.label+'</h3><p>'+c.short+'</p><div class="car-meta"><span>'+ (id==='v'?'Бизнес-вэн':'Седан')+'</span><span>'+ (id==='v'?'Для совместных поездок':'Для индивидуальных поездок')+'</span></div><div class="car-actions"><a class="button secondary small" href="car.html?id='+id+'">Об автомобиле</a><a class="button small" href="'+bookURL('Трансфер',id)+'">Выбрать автомобиль</a></div></div></article>'}
function fleetCards(){return '<div class="fleet-grid">'+fleetCard('v')+fleetCard('s')+'</div>'}
function callout(title='Каждая поездка начинается с вашего маршрута.',desc='Расскажите, куда и когда вы хотите отправиться. Выберите подходящий автомобиль и оставьте детали поездки.'){return '<div class="callout"><div><h2>'+title+'</h2><p>'+desc+'</p></div><a class="button" href="booking.html">Заказать поездку</a></div>'}
function booking(){
 const types=['Трансфер','Межгород','Водитель на день'];
 const carOptions=['any','v','s'].map(id=>{
  if(id==='any')return '<label class="choose-car choose-auto"><input type="radio" name="car" value="any" checked><span class="radio-ui" aria-hidden="true"></span><span class="choose-copy"><strong>Подберите за меня</strong><small>Подходящий класс по маршруту и багажу</small></span></label>';
  const c=cars[id];
  return '<label class="choose-car"><input type="radio" name="car" value="'+id+'"><img src="'+A+c.img+'" alt="" loading="lazy"><span class="choose-copy"><strong>'+c.name+'</strong><small>'+c.class+(c.model?' · '+c.model:'')+'</small></span><span class="radio-ui" aria-hidden="true"></span></label>';
 }).join('');
 return '<div class="booking ux-booking" id="booking"><div class="book-head"><div><h2>Заказать поездку</h2><p>Укажите детали маршрута, чтобы запросить стоимость.</p></div><div class="step-count" id="step-count" aria-live="polite">Шаг 1 из 2</div></div><div class="book-progress" aria-label="Этапы бронирования"><button type="button" class="progress-item current" data-step-link="1" aria-current="step"><span>1</span> Маршрут</button><div class="progress-line"></div><button type="button" class="progress-item" data-step-link="2" disabled><span>2</span> Автомобиль и контакты</button></div><form id="trip-form" novalidate><section class="book-step" data-book-step="1" aria-labelledby="route-title"><h3 class="sr-only" id="route-title" tabindex="-1">Маршрут</h3><div class="tabs" role="group" aria-label="Тип поездки">'+types.map((t,i)=>'<button type="button" data-type="'+t+'" aria-pressed="'+(i===0)+'">'+t+'</button>').join('')+'</div><div class="route-label-row"><span>Маршрут поездки</span><button type="button" class="swap-control" id="swap-route">Поменять местами</button></div><div class="route-row ux-route"><label class="field route-field"><span>Откуда</span><div class="route-input origin"><span class="route-marker" aria-hidden="true"></span><input name="from" placeholder="Город, адрес, аэропорт" autocomplete="off" required maxlength="200"></div></label><label class="field route-field"><span id="to-label">Куда</span><div class="route-input destination"><span class="route-marker" aria-hidden="true"></span><input name="to" placeholder="Город, адрес, отель" autocomplete="off" required maxlength="200"></div></label></div><div class="details-row ux-details"><label class="field"><span>Дата поездки</span><input name="date" type="date" required></label><label class="field"><span>Время подачи</span><input name="time" type="time" required></label><label class="field"><span>Пассажиры</span><select name="passengers" required>'+[1,2,3,4,5,6,7,8].map(n=>'<option value="'+n+'">'+n+(n===1?' пассажир':n<5?' пассажира':' пассажиров')+'</option>').join('')+'<option value="9+">9 и более</option></select></label><label class="field duration-field" hidden><span>Длительность</span><select name="duration" disabled><option value="">Выберите длительность</option><option>2 часа</option><option>4 часа</option><option>6 часов</option><option>8 часов</option><option>12 часов</option><option>По согласованию</option></select></label></div><label class="check asap-check"><input name="asap" type="checkbox">Как можно скорее</label><div class="book-actions"><button class="button booking-action full" type="submit">Выбрать автомобиль</button><p class="booking-note">Стоимость и доступность согласовываются до бронирования.</p></div></section><section class="book-step" data-book-step="2" aria-labelledby="car-title" hidden><div class="route-summary"><div class="summary-route-text"><strong id="summary-route"></strong><span id="summary-datetime"></span></div><button class="edit-route" type="button" data-back>Изменить</button></div><fieldset class="car-options"><legend id="car-title" tabindex="-1">Подходящий автомобиль</legend>'+carOptions+'</fieldset><p class="capacity-hint" id="capacity-hint">Уточним вместимость и багаж перед подтверждением поездки.</p><div class="contact-fields"><label class="field"><span>Ваше имя <span class="optional">(необязательно)</span></span><input name="name" autocomplete="given-name" placeholder="Как к вам обращаться" maxlength="80"></label><label class="field"><span>Номер телефона</span><input name="phone" type="tel" autocomplete="tel" inputmode="tel" placeholder="+375 (__) ___-__-__" required maxlength="35"></label></div><details class="extra-notes"><summary>Дополнительные пожелания <span class="optional">(необязательно)</span></summary><label class="field"><span>Рейс, багаж, остановки, детское кресло</span><textarea name="notes" placeholder="Например, встреча в аэропорту, 2 чемодана" maxlength="600"></textarea></label></details><div class="book-actions confirm-actions"><button type="button" class="button secondary" data-back>Назад</button><button class="button booking-action" type="submit">Запросить стоимость</button></div><p class="booking-note">На следующем шаге проверьте детали запроса. Оплата не требуется.</p></section><section id="review" class="review ux-review" aria-live="polite" hidden></section></form></div>';
}
const faqItems=[
 ['Как узнать стоимость поездки?','Укажите маршрут, дату, количество пассажиров и желаемый автомобиль. Стоимость и доступность согласовываются индивидуально, до подтверждения заказа.'],
 ['Что делать, если я не знаю, какой автомобиль выбрать?','Выберите вариант «Подберите за меня» при оформлении запроса и укажите количество пассажиров и багаж.'],
 ['Можно ли запланировать поездку заранее?','Да, при оформлении запроса укажите необходимую дату и время. Доступность автомобиля подтверждается отдельно.'],
 ['Могу ли я добавить остановки или встречу по рейсу?','Укажите номер рейса, дополнительные остановки или требования к багажу в поле пожеланий. Условия согласовываются перед поездкой.'],
 ['Можно ли заказать трансфер для компании?','Да, предусмотрен индивидуальный формат для деловых поездок и мероприятий. Подробнее — в разделе «Для бизнеса».']
];
function faq(){return '<section class="section shell faq-section"><div class="faq-intro"><h2>Частые вопросы</h2><p>Всё, что важно знать до оформления поездки.</p><a class="text-link" href="contacts.html">Связаться с VANTIER</a></div><div class="faq-list">'+faqItems.map(([q,a])=>'<details class="faq-item"><summary>'+q+'</summary><p>'+a+'</p></details>').join('')+'</div></section>'}
function howItWorks(){return '<section class="section shell process-section"><div class="section-title"><h2>От маршрута до поездки</h2></div><div class="process-grid"><article><h3>Укажите маршрут</h3><p>Адрес подачи, назначение, дата и время.</p></article><article><h3>Выберите автомобиль</h3><p>Подходящий класс или подбор под ваши пожелания.</p></article><article><h3>Согласуйте условия</h3><p>Стоимость и доступность подтверждаются до поездки.</p></article></div></section>'}
function home(){return '<section class="hero"><div class="shell"><h1>Дорога.<br>В вашем ритме.</h1><p>Персональные и деловые поездки премиум-класса</p><div class="hero-actions"><a class="button" href="#booking">Узнать стоимость поездки</a><a class="hero-secondary" href="fleet.html">Посмотреть автопарк</a></div></div></section><section class="section tight shell">'+booking()+'</section>'+howItWorks()+'<section class="section shell"><div class="section-title"><h2>Куда бы вы ни направлялись</h2><a href="services.html" class="text-link">Все услуги</a></div><div class="service-grid">'+services.slice(0,3).map(serviceCard).join('')+'</div></section><section class="section border-top shell"><div class="section-title"><h2>Наш автопарк</h2><p>Выберите пространство и формат, который подходит именно вашей поездке.</p></div>'+fleetCards()+'</section><section class="section border-top shell"><div class="split">'+image('interior-light.webp','Салон автомобиля премиум-класса','class="split-img" loading="lazy"')+'<div class="split-copy"><h2>Поездка на ваших условиях.</h2><p class="lead">VANTIER — сервис организации персональных и деловых поездок. Один запрос, подходящий автомобиль и маршрут, согласованный под ваше расписание.</p><a class="button secondary" href="about.html">О сервисе</a></div></div></section><section class="section shell">'+callout()+'</section>'+faq()+' ' }
function servicesPage(){return heading('Услуги','Поездки для личных и деловых целей — от аэропорта до индивидуального маршрута.')+'<section class="shell section tight"><div class="service-grid">'+services.map(serviceCard).join('')+'</div></section><section class="section shell">'+callout()+'</section>'}
function servicePage(){const s=services.find(x=>x.id===params.get('id'))||services[0];return '<section class="hero-inner" style="--bg:url(assets/'+s.img+')"><div class="shell"><div class="breadcrumbs"><a href="index.html">Главная</a> / <a href="services.html">Услуги</a></div><h1>'+s.title+'</h1><p>'+s.description+'</p><a class="button" href="'+bookURL(s.type,'any',s.title)+'">Оформить запрос</a></div></section><section class="section shell"><div class="split"><div class="split-copy"><h2>Организуем поездку под ваш маршрут</h2><p class="lead">'+s.detail+'</p><a href="'+bookURL(s.type,'any',s.title)+'" class="button secondary">Запланировать поездку</a></div>'+image(s.img,s.title,'class="split-img"')+'</div></section><section class="section border-top shell"><div class="section-title"><h2>Подходящий автомобиль</h2></div>'+fleetCards()+'</section>'}
function fleetPage(){return heading('Автопарк','Два класса автомобилей для персональных, семейных и деловых поездок.')+'<section class="section tight shell">'+fleetCards()+'<p class="demo-disclosure">Фотографии демонстрируют класс и модель автомобиля. Фактическая комплектация и вместимость уточняются при заказе.</p></section><section class="section shell">'+callout('Не знаете, какой автомобиль выбрать?','Укажите маршрут, количество пассажиров и багаж — подберём подходящий формат поездки.')+'</section>'}
function carPage(){const id=params.get('id')==='s'?'s':'v',c=cars[id];return heading(c.label,c.class,'<a href="fleet.html">Автопарк</a><span> / </span>')+'<section class="section tight shell"><div class="detail-grid">'+image(c.img,c.label,'class="detail-photo"')+'<div class="split-copy"><h2>'+c.name+'</h2><p>'+c.description+'</p><ul class="info-list">'+c.features.map(f=>'<li>'+f+'</li>').join('')+'<li>'+c.capacity+' при заказе</li></ul><a href="'+bookURL('Трансфер',id)+'" class="button">Выбрать автомобиль</a><p class="demo-disclosure">Иллюстративное фото модели, не фотография конкретного автомобиля.</p></div></div></section><section class="section border-top shell"><div class="section-title"><h2>Другой класс</h2></div><div class="fleet-grid">'+fleetCard(id==='v'?'s':'v')+'</div></section>'}
function bookingPage(){return '<section class="section tight shell booking-page-shell"><div class="breadcrumbs"><a href="index.html">Главная</a><span> / </span><span>Бронирование</span></div><h1 class="sr-only">Бронирование поездки</h1>'+booking()+'</section>'+howItWorks()+faq()}
function businessPage(){return '<section class="hero-inner" style="--bg:url(assets/hotel-light.webp)"><div class="shell"><div class="breadcrumbs"><a href="index.html">Главная</a> / <span>Для бизнеса</span></div><h1>Ваш бизнес.<br>Ваш маршрут.</h1><p>Транспортное сопровождение встреч, делегаций и мероприятий — в едином сервисе VANTIER.</p><a href="'+bookURL('Водитель на день','any','Корпоративная поездка')+'" class="button">Обсудить обслуживание</a></div></section><section class="section shell"><div class="section-title"><h2>Форматы сотрудничества</h2></div><div class="steps"><article><h3>Деловые трансферы</h3><p>Встреча партнёров, поездки между офисами, аэропортами и отелями.</p></article><article><h3>Мероприятия</h3><p>Согласование маршрутов и времени подачи для гостей конференций и частных событий.</p></article><article><h3>Регулярные поездки</h3><p>Индивидуальный формат для компаний с повторяющимися потребностями в транспорте.</p></article></div></section><section class="section border-top shell"><div class="section-title"><h2>Автомобили для бизнеса</h2></div>'+fleetCards()+'</section><section class="section shell">'+callout('Обсудим вашу задачу.','Оставьте детали: формат мероприятия, даты, маршрут и количество пассажиров.')+'</section>'}
function aboutPage(){return heading('О VANTIER','Сервис персональных и деловых поездок, организованный вокруг вашего маршрута.')+'<section class="section tight shell"><div class="split">'+image('hotel-light.webp','Автомобиль у входа в отель','class="split-img"')+'<div class="split-copy"><h2>Дорога как часть вашего дня.</h2><p class="lead">Мы создаём VANTIER как агентство трансферов — не привязанное к одному водителю или автомобилю. Наша задача — подобрать формат транспорта под потребность клиента и согласовать детали поездки заранее.</p><p>В основе первого автопарка — Mercedes-Benz V-Class и S-Class. В дальнейшем сервис сможет включать дополнительные классы автомобилей и направления.</p></div></div></section><section class="section border-top shell"><h2 style="margin-bottom:26px">Наш подход</h2><div class="steps"><article><h3>Индивидуальность</h3><p>Маршрут, формат поездки и ваши пожелания определяют условия заказа.</p></article><article><h3>Прозрачность</h3><p>Стоимость и доступность автомобиля согласовываются до подтверждения.</p></article><article><h3>Внимание к деталям</h3><p>Время подачи, багаж и дополнительные остановки обсуждаются заранее.</p></article></div></section><section class="section shell">'+callout()+'</section>'}
function contactsPage(){return heading('Контакты','Свяжитесь с VANTIER по вопросам поездок и корпоративного обслуживания.')+'<section class="section tight shell"><div class="split"><div class="contact-box"><h2>Обсудить поездку</h2><p>Маршрут, время подачи, класс автомобиля и дополнительные пожелания можно указать в форме бронирования.</p><a class="contact-phone" href="'+phoneURL+'">'+phoneDisplay+'</a><a class="button" href="booking.html">Оставить данные поездки</a><div class="business-details"><h3>Реквизиты</h3><p>ИП Зятиков Сергей Леонидович<br>Регистрационный номер: 193320050<br>Дата регистрации: 02.10.2019</p></div></div>'+image('hotel-light.webp','Подъезд к современному отелю','class="split-img"')+'</div></section><section class="section shell"><div class="callout"><div><h2>Корпоративным клиентам</h2><p>Для регулярного транспортного обслуживания, деловых встреч и мероприятий.</p></div><a href="business.html" class="button secondary">Для бизнеса</a></div></section>'}
const pages={home,services:servicesPage,service:servicePage,fleet:fleetPage,car:carPage,booking:bookingPage,business:businessPage,about:aboutPage,contacts:contactsPage};
const mobileCTA=page==='booking'?'': '<div class="mobile-action"><a href="'+(page==='home'?'#booking':page==='car'?bookURL('Трансфер',params.get('id')==='s'?'s':'v'):page==='service'?(services.find(s=>s.id===params.get('id'))?bookURL(services.find(s=>s.id===params.get('id')).type,'any',services.find(s=>s.id===params.get('id')).title):'booking.html'):'booking.html')+'" class="button full">Заказать поездку</a></div>';
document.getElementById('app').innerHTML='<a class="skip-link" href="#main">К основному содержанию</a>'+header()+'<main id="main">'+(pages[page]||home)()+'</main>'+footer()+mobileCTA;
const menu=document.querySelector('.menu-toggle'),navigation=document.querySelector('.nav');
const mobileAction=document.querySelector('.mobile-action');
function closeMenu(restore=false){navigation.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.innerHTML='<span class="menu-icon" aria-hidden="true"></span><span>Меню</span>';if(restore)menu.focus();document.body.classList.remove('menu-open')}
menu.addEventListener('click',()=>{if(navigation.classList.contains('open'))return closeMenu();navigation.classList.add('open');menu.setAttribute('aria-expanded','true');menu.innerHTML='<span class="menu-icon close" aria-hidden="true"></span><span>Закрыть</span>';document.body.classList.add('menu-open')});
navigation.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()});
document.addEventListener('click',e=>{if(navigation.classList.contains('open')&&!e.target.closest('.header'))closeMenu()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&navigation.classList.contains('open'))closeMenu(true)});
if(mobileAction&&page==='home'){
 const observed=document.getElementById('booking');
 if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{mobileAction.classList.toggle('is-hidden',entry.isIntersecting)}, {threshold:0.05}).observe(observed);
}
const form=document.getElementById('trip-form');
if(form){
 let type='Трансфер',step=1,routeReady=false,sending=false,delivered=false,requestId=null;
 let widgetId=null,widgetLoad=null,reviewVersion=0;
 const api=location.protocol==='https:'?location.origin:'';
 function removeWidget(){if(widgetId!==null){try{window.turnstile?.remove(widgetId)}catch{}widgetId=null}}
 function loadTurnstile(){
  if(window.turnstile)return Promise.resolve(window.turnstile);
  if(!widgetLoad)widgetLoad=new Promise((resolve,reject)=>{
   const script=document.createElement('script');script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';script.async=true;
   const timeout=setTimeout(()=>reject(new Error('challenge timeout')),12000);
   script.onload=()=>{clearTimeout(timeout);if(window.turnstile)resolve(window.turnstile);else reject(new Error('challenge unavailable'))};
   script.onerror=()=>{clearTimeout(timeout);reject(new Error('challenge unavailable'))};document.head.append(script);
  }).catch(e=>{widgetLoad=null;throw e});
  return widgetLoad;
 }
 const panels=[...form.querySelectorAll('[data-book-step]')],review=document.getElementById('review');
 const dateControl=form.elements.date,timeControl=form.elements.time,asapControl=form.elements.asap;
 form.querySelectorAll('.field').forEach(label=>{const el=label.querySelector('input,select,textarea'),caption=label.querySelector(':scope > span');if(el&&caption){caption.id=caption.id||'field-label-'+el.name;el.setAttribute('aria-labelledby',caption.id)}});
 const dateText=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
 dateControl.min=dateText(new Date());
 function currentTime(){const d=new Date();return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')}
 function updateTimeMin(){timeControl.min=dateControl.value===dateText(new Date())?currentTime():'';timeControl.setCustomValidity('')}
 function updateType(value){
  if(!['Трансфер','Межгород','Водитель на день'].includes(value))value='Трансфер';
  type=value;form.querySelectorAll('[data-type]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.type===type)));
  let daily=type==='Водитель на день';document.getElementById('to-label').textContent=daily?'Район / план маршрута':'Куда';form.elements.to.placeholder=daily?'Например, поездки по городу':'Город, адрес, отель';form.elements.to.required=!daily;document.getElementById('swap-route').hidden=daily;
  let duration=form.elements.duration;duration.closest('.duration-field').hidden=!daily;duration.disabled=!daily;duration.required=daily;if(!daily){clearFieldError(duration)}if(daily){clearFieldError(form.elements.to)}
 }
 function syncAsap(){const asap=asapControl.checked;[dateControl,timeControl].forEach(el=>{el.disabled=asap;el.required=!asap;clearFieldError(el)});if(!asap)updateTimeMin()}
 function selectedCar(){return form.elements.car.value||'any'}
 function syncCar(){
  form.querySelectorAll('.choose-car').forEach(l=>l.classList.toggle('selected',l.querySelector('input').checked));
  document.getElementById('capacity-hint').textContent=selectedCar()==='any'?'Подберём класс по количеству пассажиров и багажа.':'Вместимость и доступность конкретного автомобиля уточняются перед подтверждением.';
 }
 function setSummary(){
  const from=form.elements.from.value.trim(),to=form.elements.to.value.trim();
  document.getElementById('summary-route').textContent=to?from+' — '+to:from;
  let when=asapControl.checked?'Как можно скорее':dateControl.value.split('-').reverse().join('.')+' в '+timeControl.value;
  let count=form.elements.passengers.selectedOptions[0].textContent;
  document.getElementById('summary-datetime').textContent=[type,when,count,type==='Водитель на день'?form.elements.duration.value:''].filter(Boolean).join(' · ');
 }
 function updateProgress(){
  const a=document.querySelector('[data-step-link="1"]'),b=document.querySelector('[data-step-link="2"]');
  [a,b].forEach((el,i)=>{const n=i+1;el.classList.toggle('current',step===n);el.classList.toggle('completed',step>n);if(step===n)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current')});
  b.disabled=!routeReady;document.getElementById('step-count').textContent=step===3?(delivered?'Запрос отправлен':'Проверка запроса'):'Шаг '+step+' из 2';
 }
 function reveal(n,{focus=true}={}){
  if(n!==3){reviewVersion++;removeWidget()}
  step=n;panels.forEach((p,i)=>{p.hidden=i+1!==n});review.hidden=n!==3;
  if(n===2){setSummary();syncCar()}updateProgress();
  if(focus){
   const el=n===1?document.getElementById('route-title'):n===2?document.getElementById('car-title'):review.querySelector('h3');
   if(el){el.focus({preventScroll:true});document.getElementById('booking').scrollIntoView({behavior:'instant',block:'start'})}
  }
 }
 function clearFieldError(el){
  const field=el.closest('.field');if(!field)return;
  field.querySelector('.field-error')?.remove();el.removeAttribute('aria-invalid');el.removeAttribute('aria-describedby');el.setCustomValidity('');
 }
 function displayFieldError(el,message){
  clearFieldError(el);el.setCustomValidity(message);el.setAttribute('aria-invalid','true');
  const field=el.closest('.field');if(field){const err=document.createElement('span');err.className='field-error';err.id='error-'+el.name;err.setAttribute('role','alert');err.textContent=message;field.append(err);el.setAttribute('aria-describedby',err.id)}
  el.focus({preventScroll:true});el.scrollIntoView({behavior:'instant',block:'center'});return false;
 }
 function validateRoute(){
  const from=form.elements.from,to=form.elements.to,duration=form.elements.duration;
  [from,to,dateControl,timeControl,duration].forEach(clearFieldError);
  if(!from.value.trim())return displayFieldError(from,'Укажите адрес подачи.');
  if(to.required&&!to.value.trim())return displayFieldError(to,'Укажите адрес назначения.');
  if(!asapControl.checked){
   if(!dateControl.value)return displayFieldError(dateControl,'Выберите дату поездки.');
   if(dateControl.value<dateText(new Date()))return displayFieldError(dateControl,'Выберите сегодняшнюю или будущую дату.');
   if(!timeControl.value)return displayFieldError(timeControl,'Укажите время подачи.');
   updateTimeMin();
   if(new Date(dateControl.value+'T'+timeControl.value).getTime()<Date.now()-60000)return displayFieldError(timeControl,'Выберите время в будущем или отметьте «Как можно скорее».');
  }
  if(duration.required&&!duration.value)return displayFieldError(duration,'Выберите длительность поездки.');
  return true;
 }
 function validateContacts(){
  const p=form.elements.phone,digits=p.value.replace(/\D/g,'');clearFieldError(p);
  if(digits.length<7||digits.length>15||!/^[-+0-9\s().]+$/.test(p.value))return displayFieldError(p,'Введите корректный номер телефона.');
  return true;
 }
 async function buildReview(){
  const version=++reviewVersion;removeWidget();
  const f=new FormData(form),car=selectedCar();
  const rows=[['Тип поездки',type],['Откуда',f.get('from')],['Куда / маршрут',f.get('to')||'Уточняется'],['Время подачи',f.has('asap')?'Как можно скорее':f.get('date').split('-').reverse().join('.')+' в '+f.get('time')],['Пассажиры',form.elements.passengers.selectedOptions[0].textContent],...(type==='Водитель на день'?[['Длительность',f.get('duration')]]:[]),['Автомобиль',cars[car]?.label||'Подобрать автомобиль'],['Имя',f.get('name')||'Не указано'],['Телефон',f.get('phone')],['Пожелания',f.get('notes')||'Не указаны']];
  delivered=false;requestId=globalThis.crypto?.randomUUID?.()||String(Date.now())+'-'+Math.random().toString(36).slice(2,12);
  review.replaceChildren();
  const h=document.createElement('h3');h.textContent='Проверьте запрос';h.tabIndex=-1;
  const description=document.createElement('p');description.textContent='Проверьте детали поездки. Стоимость и доступность автомобиля подтвердит менеджер.';
  const dl=document.createElement('dl');rows.forEach(([k,v])=>{let dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=k;dd.textContent=v;dl.append(dt,dd)});
  const actions=document.createElement('div');actions.className='review-actions';const copy=document.createElement('button');copy.type='button';copy.className='button';copy.textContent='Скопировать запрос';
  copy.onclick=async()=>{let str='VANTIER — запрос поездки\n'+rows.map(([k,v])=>k+': '+v).join('\n');try{await navigator.clipboard.writeText(str);copy.textContent='Запрос скопирован'}catch{let ta=document.createElement('textarea');ta.value=str;ta.readOnly=true;ta.style.width='100%';review.append(ta);ta.select();copy.textContent='Текст запроса выделен'}};
  const edit=document.createElement('button');edit.type='button';edit.className='button secondary';edit.textContent='Изменить данные';edit.onclick=()=>reveal(2);
  const send=document.createElement('button');send.type='button';send.className='button';send.textContent='Отправить заявку';send.disabled=true;
  const consent=document.createElement('label');consent.className='lead-consent';const agree=document.createElement('input');agree.type='checkbox';const consentText=document.createElement('span');consentText.textContent='Согласен на передачу указанных данных в личные чаты уполномоченных ответственных за обработку заявок VANTIER для связи по моей поездке.';consent.append(agree,consentText);consent.hidden=true;
  const status=document.createElement('p');status.className='lead-status';status.setAttribute('role','status');status.textContent='Проверяем возможность отправки…';
  let configured=false,token='';
  const syncSend=()=>{send.disabled=!agree.checked||!configured||!token||sending||delivered};
  agree.onchange=syncSend;
  const call=document.createElement('a');call.className='button secondary';call.href=phoneURL;call.textContent='Позвонить '+phoneDisplay;
  actions.append(send,copy,edit,call);review.append(h,description,dl,consent,status,actions);reveal(3);
  let siteKey='';
  try{if(api){const response=await fetch(api+'/api/booking/status',{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(8000)});const data=await response.json();configured=response.ok&&data.configured===true&&typeof data.siteKey==='string'&&data.siteKey.length>0;siteKey=data.siteKey}}catch{}
  if(version!==reviewVersion||step!==3)return;
  if(!configured){send.hidden=true;consent.hidden=true;status.textContent='Онлайн-отправка пока не подключена. Запрос не отправлен. Позвоните нам или скопируйте данные.';return}
  consent.hidden=false;status.textContent='Проверяем защиту от автоматических заявок…';
  const widget=document.createElement('div');widget.style.maxWidth='100%';widget.style.margin='12px 0';review.insertBefore(widget,actions);
  try{
   const turnstile=await loadTurnstile();
   if(version!==reviewVersion||step!==3)return;
   widgetId=turnstile.render(widget,{sitekey:siteKey,action:'vantier_booking',theme:'light',size:'flexible',
    callback:value=>{if(version!==reviewVersion)return;token=value;status.textContent='Отправьте заявку после проверки данных.';syncSend()},
    'expired-callback':()=>{if(version!==reviewVersion)return;token='';status.textContent='Повторите проверку, чтобы отправить заявку.';syncSend()},
    'error-callback':()=>{if(version!==reviewVersion)return;token='';status.textContent='Не удалось пройти проверку. Вы можете позвонить нам или скопировать запрос.';syncSend()}
   });
  }catch{send.hidden=true;status.textContent='Проверка недоступна. Позвоните нам или скопируйте запрос.';return}
  syncSend();
  send.onclick=async()=>{
   if(sending||delivered||!agree.checked||!token||version!==reviewVersion)return;
   sending=true;send.disabled=true;edit.disabled=true;agree.disabled=true;document.querySelectorAll('[data-step-link]').forEach(x=>x.disabled=true);status.textContent='Отправляем заявку…';send.textContent='Отправка…';
   try{
    const payload={id:requestId,type,from:f.get('from'),to:f.get('to')||'',asap:f.has('asap'),date:f.get('date')||'',time:f.get('time')||'',passengers:f.get('passengers'),duration:f.get('duration')||'',car,name:f.get('name')||'',phone:f.get('phone'),notes:f.get('notes')||'',consent:true,turnstileToken:token};
    const res=await fetch(api+'/api/booking',{method:'POST',credentials:'omit',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:AbortSignal.timeout(25000)});
    const result=await res.json();
    if(!res.ok||result.ok!==true)throw new Error('not confirmed');
    delivered=true;h.textContent='Заявка отправлена';description.textContent='Менеджер получил ваш запрос. Он свяжется с вами для уточнения стоимости и подтверждения поездки.';status.textContent='Номер заявки: '+requestId.slice(0,8).toUpperCase();send.hidden=true;edit.hidden=true;consent.hidden=true;copy.hidden=true;removeWidget();widget.hidden=true;updateProgress();
   }catch{status.textContent='Не удалось подтвердить доставку заявки. Чтобы избежать повторной отправки, свяжитесь с нами по телефону и сообщите номер заявки '+requestId.slice(0,8).toUpperCase()+'.';send.hidden=true;consent.hidden=true;edit.hidden=true;removeWidget();widget.hidden=true}
   finally{sending=false}
  };
 }
 form.querySelectorAll('[data-type]').forEach(b=>b.addEventListener('click',()=>updateType(b.dataset.type)));
 document.getElementById('swap-route').addEventListener('click',()=>{let temp=form.elements.from.value;form.elements.from.value=form.elements.to.value;form.elements.to.value=temp;clearFieldError(form.elements.from);clearFieldError(form.elements.to)});
 form.querySelectorAll('[data-back]').forEach(b=>b.addEventListener('click',()=>reveal(1)));
 document.querySelectorAll('[data-step-link]').forEach(b=>b.addEventListener('click',()=>{let n=Number(b.dataset.stepLink);if(n===1)reveal(1);else if(step!==1&&routeReady)reveal(2);else if(validateRoute()){routeReady=true;reveal(2)}}));
 form.querySelectorAll('[name="car"]').forEach(r=>r.addEventListener('change',syncCar));
 form.querySelectorAll('.choose-car').forEach(label=>label.addEventListener('click',e=>{if(e.target.tagName==='INPUT')return;e.preventDefault();const radio=label.querySelector('input');radio.checked=true;radio.focus({preventScroll:true});syncCar()}));
 asapControl.addEventListener('change',syncAsap);dateControl.addEventListener('change',updateTimeMin);
 form.addEventListener('input',e=>{if(e.target.setCustomValidity)clearFieldError(e.target)});
 if(params.has('type'))updateType(params.get('type'));
 if(['v','s','any'].includes(params.get('car')))form.elements.car.value=params.get('car');
 if(params.get('service')){form.elements.notes.value=params.get('service');form.querySelector('.extra-notes').open=true}
 syncCar();syncAsap();
 form.addEventListener('submit',e=>{e.preventDefault();if(step===1){if(validateRoute()){routeReady=true;reveal(2)}}else if(step===2&&validateContacts())buildReview()});
}
