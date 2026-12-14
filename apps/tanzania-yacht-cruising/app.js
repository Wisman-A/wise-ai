const WHATSAPP_URL = 'https://wa.me/message/ZHZGLOH3TBCBE1';

const translations = {
  en: {
    skip: 'Skip to content', nav_experiences: 'Experiences', nav_destinations: 'Destinations', nav_about: 'The experience', nav_book: 'Plan a cruise',
    hero_eyebrow: 'DAR ES SALAAM · TANZANIA', hero_title: 'The Indian Ocean,\non your own time.', hero_description: 'Private yacht cruises from Slipway Beach to the islands, with room to slow down and make the day yours.', hero_primary: 'Plan your cruise', hero_secondary: 'Explore the journeys', hero_departure: 'Setting sail from Slipway Beach', hero_card_kicker: 'A DAY THAT FEELS LIKE YOURS', hero_card_title: 'Your private escape.', hero_card_foot: 'Mbudya · Bongoyo · open sea', tag_half: 'Half-day', tag_full: 'Full-day', tag_sunset: 'Sunset', hero_bottom_left: 'PRIVATE CHARTERS ON THE TANZANIAN COAST', hero_bottom_right: 'SCROLL TO EXPLORE',
    experience_eyebrow: 'MADE FOR THE MOMENT', experience_title: 'Choose your kind\nof blue.', experience_intro: 'A few hours or the whole day. Island hopping or golden-hour sailing. Tell us what you have in mind and we’ll help shape the rest.',
    card_half_eyebrow: 'A LITTLE TIME OUT', card_half_title: 'Half-day cruise', card_half_text: 'Slip away from the city, find your sea legs and spend a few unhurried hours on the water.', card_full_eyebrow: 'MAKE A DAY OF IT', card_full_title: 'Full-day escape', card_full_text: 'Take the long way around. Discover the coast, pause by the islands and stay out as long as the day allows.', card_sunset_eyebrow: 'GOLDEN HOUR, AFLOAT', card_sunset_title: 'Sunset sailing', card_sunset_text: 'Watch the shoreline soften into evening and let the last light linger a little longer.', card_cta: 'Ask about this cruise', availability_note: 'Every cruise is arranged privately. Dates, routes and availability are confirmed with the crew.',
    destination_eyebrow: 'JUST BEYOND THE SHORE', destination_title: 'The city fades.\nThe sea opens.', destination_text: 'From Slipway Beach, set a course for clear water, island air and a different view of Dar es Salaam. Mbudya and Bongoyo are part of the picture; your crew can help plan a route that fits the day.', destination_cta: 'Ask about a route', destination_note: 'Routes depend on sea and weather conditions.', map_slipway: 'SLIPWAY BEACH', map_bongoyo: 'BONGOYO', map_mbudya: 'MBUDYA ISLAND', map_sea: 'INDIAN OCEAN',
    how_eyebrow: 'EASY DOES IT', how_title: 'From “what if”\nto out at sea.', how_intro: 'Start with an idea. The crew will help you check the date, choose a cruise and talk through the details.', step1_title: 'Pick a day', step1_text: 'Share a preferred date, the kind of cruise and how many people are coming along.', step2_title: 'Plan with the crew', step2_text: 'Confirm availability, departure time, route and any details that matter to your group.', step3_title: 'Enjoy the water', step3_text: 'Once your details are confirmed, meet at the agreed departure point and let the day unfold.',
    band_eyebrow: 'THE WATER IS WAITING', band_title: 'Your next favourite\nday starts here.', band_text: 'Tell us what you’re imagining. We’ll help you work out the rest.', band_cta: 'Start a booking request',
    faq_eyebrow: 'GOOD TO KNOW', faq_title: 'A few things\nbefore you go.', faq_intro: 'Have another question? Send it to the crew when you enquire.', faq_q1: 'Where do cruises depart from?+', faq_a1: 'The profile lists Slipway Beach in Dar es Salaam. Confirm the meeting point and timing with the crew when arranging your cruise.', faq_q2: 'Can we visit Mbudya or Bongoyo?+', faq_a2: 'These islands are listed among the cruise destinations. Ask the crew about the route, conditions and any island fees for your date.', faq_q3: 'How do I know my booking is confirmed?+', faq_a3: 'The form prepares a WhatsApp enquiry only. Your date, route, price and booking are not confirmed until the Tanzania Yacht Cruising team replies.', faq_q4: 'Can I pay through this website?+', faq_a4: 'Not yet. This first version does not take payment or store booking details. Follow the payment instructions confirmed directly by the crew.',
    footer_line: 'The coast looks different from out here.', footer_instagram: 'Instagram ↗', footer_whatsapp: 'WhatsApp ↗', footer_note: 'Cruise details are confirmed directly with the crew.', back_top: 'Back to top ↑',
    dialog_kicker: 'LET’S PLAN YOUR DAY', dialog_title: 'Make an enquiry.', dialog_intro: 'Share a few details and we’ll prepare a message for the crew on WhatsApp.', field_name: 'Your name', field_experience: 'Cruise style', field_guests: 'Number of guests', field_date: 'Preferred date', field_notes: 'Anything else? Optional', optional: 'Optional', placeholder_name: 'e.g. Amina', placeholder_guests: 'e.g. 4', placeholder_notes: 'A route, a celebration, or a question...', privacy_note: 'Nothing is saved by this demo. Your message is shared with the crew only when you send it in WhatsApp.', form_submit: 'Prepare WhatsApp message', success_title: 'Your message is ready.', success_text: 'Copy the enquiry, open the crew’s WhatsApp chat and paste it there. It is not sent or saved by this website.', preview_label: 'Message preview', copy_button: 'Copy message', open_whatsapp: 'Open WhatsApp ↗', start_over: 'Make another enquiry', confirmation_warning: 'Your cruise is only confirmed after the crew replies.', copy_done: 'Copied!', copy_error: 'Select and copy the message', message_intro: 'Hello Tanzania Yacht Cruising, I would like to enquire about a private cruise.', message_name: 'Name', message_experience: 'Cruise', message_guests: 'Guests', message_date: 'Preferred date', message_notes: 'Notes', date_invalid: 'Please choose today or a future date.',
    mobile_open: 'Open navigation', mobile_close: 'Close navigation', close_form: 'Close booking form', language_label: 'Badili lugha kwenda Kiswahili'
  },
  sw: {
    skip: 'Ruka hadi kwenye maudhui', nav_experiences: 'Safari', nav_destinations: 'Maeneo', nav_about: 'Jinsi inavyofanya kazi', nav_book: 'Panga safari',
    hero_eyebrow: 'DAR ES SALAAM · TANZANIA', hero_title: 'Bahari ya Hindi,\nkwa muda wako.', hero_description: 'Safari binafsi za yacht kutoka Slipway Beach hadi visiwani—pumzika na uufanye siku uwe wako.', hero_primary: 'Panga safari yako', hero_secondary: 'Angalia safari', hero_departure: 'Safari huanzia Slipway Beach', hero_card_kicker: 'SIKU INAYOKUFAA WEWE', hero_card_title: 'Mapumziko yako binafsi.', hero_card_foot: 'Mbudya · Bongoyo · bahari wazi', tag_half: 'Nusu siku', tag_full: 'Siku nzima', tag_sunset: 'Machweo', hero_bottom_left: 'SAFARI BINAFSI KATIKA PWANI YA TANZANIA', hero_bottom_right: 'SHUKA UTAZAME',
    experience_eyebrow: 'WAKATI WAKO WA BAHARI', experience_title: 'Chagua ladha yako\nya bahari.', experience_intro: 'Masaa machache au siku nzima. Kutembelea visiwa au kusafiri wakati wa machweo. Tuambie unachofikiria, tutakusaidia kupanga mengine.',
    card_half_eyebrow: 'PUMZIKO FUPI', card_half_title: 'Safari ya nusu siku', card_half_text: 'Ondoka jijini, zoea upepo wa bahari na furahia masaa machache bila haraka majini.', card_full_eyebrow: 'TUMIA SIKU NZIMA', card_full_title: 'Mapumziko ya siku nzima', card_full_text: 'Chukua njia ndefu. Gundua pwani, simama karibu na visiwa na kaa majini kadiri siku inavyoruhusu.', card_sunset_eyebrow: 'MACHWEO BAHARINI', card_sunset_title: 'Safari ya machweo', card_sunset_text: 'Tazama pwani ikigeuka rangi za jioni na ufurahie mwanga wa mwisho wa siku.', card_cta: 'Ulizia safari hii', availability_note: 'Kila safari hupangwa binafsi. Tarehe, njia na upatikanaji huthibitishwa na wahudumu.',
    destination_eyebrow: 'KARIBU NA PWANI', destination_title: 'Jiji linabaki nyuma.\nBahari inafunguka.', destination_text: 'Kutoka Slipway Beach, elekea kwenye maji safi, upepo wa visiwani na mwonekano tofauti wa Dar es Salaam. Mbudya na Bongoyo ni sehemu ya safari; wahudumu wanaweza kusaidia kupanga njia inayofaa siku hiyo.', destination_cta: 'Ulizia njia ya safari', destination_note: 'Njia hutegemea hali ya bahari na hewa.', map_slipway: 'SLIPWAY BEACH', map_bongoyo: 'BONGOYO', map_mbudya: 'KISIWA CHA MBUDYA', map_sea: 'BAHARI YA HINDI',
    how_eyebrow: 'RAHISI TU', how_title: 'Kutoka wazo\nhadi baharini.', how_intro: 'Anza na wazo. Wahudumu watakusaidia kuthibitisha tarehe, kuchagua safari na kujadili maelezo.', step1_title: 'Chagua siku', step1_text: 'Tuma tarehe unayopendelea, aina ya safari na idadi ya watu watakaoambatana nawe.', step2_title: 'Panga na wahudumu', step2_text: 'Thibitisha nafasi, muda wa kuondoka, njia na mahitaji muhimu ya kundi lako.', step3_title: 'Furahia bahari', step3_text: 'Baada ya maelezo kuthibitishwa, kutana sehemu iliyokubaliwa na ufurahie siku.',
    band_eyebrow: 'BAHARI INAKUSUBIRI', band_title: 'Siku yako mpya\ninayopendwa inaanzia hapa.', band_text: 'Tuambie unachofikiria. Tutakusaidia kupanga mengine.', band_cta: 'Anza ombi la booking',
    faq_eyebrow: 'YA KUFAHAMU', faq_title: 'Mambo machache\nkabla ya safari.', faq_intro: 'Una swali lingine? Litume kwa wahudumu unapoulizia safari.', faq_q1: 'Safari huanzia wapi?+', faq_a1: 'Wasifu unaonyesha Slipway Beach, Dar es Salaam. Thibitisha sehemu ya kukutana na muda na wahudumu unapopanga safari.', faq_q2: 'Tunaweza kwenda Mbudya au Bongoyo?+', faq_a2: 'Visiwa hivi vimetajwa kama maeneo ya safari. Waulize wahudumu kuhusu njia, hali ya bahari na ada zozote za kisiwa kwa tarehe yako.', faq_q3: 'Nitajuaje booking imethibitishwa?+', faq_a3: 'Fomu hii huandaa ujumbe wa WhatsApp tu. Tarehe, njia, bei na booking havijathibitishwa hadi timu ya Tanzania Yacht Cruising ikujibu.', faq_q4: 'Naweza kulipia kupitia tovuti hii?+', faq_a4: 'Bado. Toleo hili halipokei malipo wala kuhifadhi taarifa za booking. Fuata maelekezo ya malipo utakayothibitishiwa moja kwa moja na wahudumu.',
    footer_line: 'Pwani inaonekana tofauti ukiwa baharini.', footer_instagram: 'Instagram ↗', footer_whatsapp: 'WhatsApp ↗', footer_note: 'Maelezo ya safari huthibitishwa moja kwa moja na wahudumu.', back_top: 'Rudi juu ↑',
    dialog_kicker: 'TUPANGE SIKU YAKO', dialog_title: 'Tuma ombi la safari.', dialog_intro: 'Jaza maelezo machache, tutakuandalia ujumbe wa kupeleka kwa wahudumu WhatsApp.', field_name: 'Jina lako', field_experience: 'Aina ya safari', field_guests: 'Idadi ya wageni', field_date: 'Tarehe unayopendelea', field_notes: 'Jambo lingine? Hiari', optional: 'Hiari', placeholder_name: 'mf. Amina', placeholder_guests: 'mf. 4', placeholder_notes: 'Njia, sherehe au swali...', privacy_note: 'Taarifa hazihifadhiwi na mfano huu. Ujumbe utashirikishwa na wahudumu pale utakapoutuma kupitia WhatsApp.', form_submit: 'Andaa ujumbe wa WhatsApp', success_title: 'Ujumbe wako uko tayari.', success_text: 'Nakili ombi, fungua WhatsApp ya wahudumu kisha bandika ujumbe. Tovuti hii haitumi wala kuhifadhi ujumbe.', preview_label: 'Hakiki ujumbe', copy_button: 'Nakili ujumbe', open_whatsapp: 'Fungua WhatsApp ↗', start_over: 'Andaa ombi lingine', confirmation_warning: 'Safari itathibitishwa tu baada ya wahudumu kujibu.', copy_done: 'Umenakiliwa!', copy_error: 'Chagua na unakili ujumbe', message_intro: 'Habari Tanzania Yacht Cruising, ningependa kuulizia safari binafsi ya yacht.', message_name: 'Jina', message_experience: 'Safari', message_guests: 'Wageni', message_date: 'Tarehe ninayopendelea', message_notes: 'Maelezo', date_invalid: 'Tafadhali chagua leo au tarehe ya baadaye.',
    mobile_open: 'Fungua menyu', mobile_close: 'Funga menyu', close_form: 'Funga fomu ya booking', language_label: 'Switch language to English'
  }
};

const languageToggle = document.querySelector('#language-toggle');
const nav = document.querySelector('#site-nav');
const menuToggle = document.querySelector('#menu-toggle');
const dialog = document.querySelector('#booking-dialog');
const form = document.querySelector('#booking-form');
const formPanel = document.querySelector('#booking-form-panel');
const successPanel = document.querySelector('#booking-success');
const dateInput = document.querySelector('#preferred-date');
const experienceSelect = document.querySelector('#experience-select');
const requestPreview = document.querySelector('#request-preview');
let currentLanguage = 'en';

function translatePage(language) {
  currentLanguage = language;
  const dictionary = translations[language];
  document.documentElement.lang = language;
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const translated = dictionary[element.dataset.i18n];
    if (translated) element.textContent = translated;
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
    const translated = dictionary[element.dataset.i18nPlaceholder];
    if (translated) element.placeholder = translated;
  });
  document.querySelectorAll('#experience-select option[data-label-en]').forEach((option) => {
    option.textContent = option.dataset[`label${language === 'sw' ? 'Sw' : 'En'}`];
  });
  languageToggle.textContent = language === 'en' ? 'SW' : 'EN';
  languageToggle.setAttribute('lang', language === 'en' ? 'sw' : 'en');
  languageToggle.setAttribute('aria-label', dictionary.language_label);
  languageToggle.title = dictionary.language_label;
  menuToggle.setAttribute('aria-label', nav.classList.contains('is-open') ? dictionary.mobile_close : dictionary.mobile_open);
  document.querySelector('#dialog-close').setAttribute('aria-label', dictionary.close_form);
  requestPreview.setAttribute('aria-label', dictionary.preview_label);
  document.title = language === 'en'
    ? 'Tanzania Yacht Cruising — Your day, your way'
    : 'Tanzania Yacht Cruising — Siku yako, kwa namna yako';
}

function closeNavigation() {
  nav.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', translations[currentLanguage].mobile_open);
}

function setDateMinimum() {
  const localToday = new Date();
  localToday.setMinutes(localToday.getMinutes() - localToday.getTimezoneOffset());
  dateInput.min = localToday.toISOString().slice(0, 10);
}

function resetBookingDialog() {
  form.reset();
  formPanel.hidden = false;
  successPanel.hidden = true;
  requestPreview.value = '';
  setDateMinimum();
}

function openBooking(experience = '') {
  resetBookingDialog();
  if (experience) experienceSelect.value = experience;
  if (typeof dialog.showModal === 'function') dialog.showModal();
  else dialog.setAttribute('open', '');
  window.setTimeout(() => dialog.querySelector('input[name="name"]').focus(), 50);
}

function formatCruiseDate(dateString) {
  const date = new Date(`${dateString}T12:00:00`);
  return new Intl.DateTimeFormat(currentLanguage === 'sw' ? 'sw-TZ' : 'en-TZ', { dateStyle: 'full' }).format(date);
}

function makeBookingMessage(data) {
  const dictionary = translations[currentLanguage];
  const lines = [
    dictionary.message_intro,
    '',
    `${dictionary.message_name}: ${data.get('name').trim()}`,
    `${dictionary.message_experience}: ${experienceSelect.selectedOptions[0].textContent}`,
    `${dictionary.message_guests}: ${data.get('guests')}`,
    `${dictionary.message_date}: ${formatCruiseDate(data.get('date'))}`
  ];
  const notes = data.get('notes').trim();
  if (notes) lines.push(`${dictionary.message_notes}: ${notes}`);
  return lines.join('\n');
}

languageToggle.addEventListener('click', () => translatePage(currentLanguage === 'en' ? 'sw' : 'en'));
menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? translations[currentLanguage].mobile_close : translations[currentLanguage].mobile_open);
});
nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeNavigation));
document.querySelectorAll('[data-open-booking]').forEach((button) => {
  button.addEventListener('click', () => {
    closeNavigation();
    openBooking(button.dataset.experience || '');
  });
});
document.querySelector('#dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('close', resetBookingDialog);
document.querySelector('#start-over').addEventListener('click', resetBookingDialog);

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const selectedDate = new Date(`${dateInput.value}T00:00:00`);
  const earliestDate = new Date(`${dateInput.min}T00:00:00`);
  if (selectedDate < earliestDate) {
    dateInput.setCustomValidity(translations[currentLanguage].date_invalid);
    dateInput.reportValidity();
    return;
  }
  dateInput.setCustomValidity('');
  requestPreview.value = makeBookingMessage(new FormData(form));
  formPanel.hidden = true;
  successPanel.hidden = false;
  document.querySelector('#copy-request').focus();
});
dateInput.addEventListener('input', () => dateInput.setCustomValidity(''));

document.querySelector('#copy-request').addEventListener('click', async (event) => {
  const button = event.currentTarget;
  try {
    await navigator.clipboard.writeText(requestPreview.value);
    button.textContent = translations[currentLanguage].copy_done;
  } catch {
    requestPreview.focus();
    requestPreview.select();
    button.textContent = translations[currentLanguage].copy_error;
  }
  window.setTimeout(() => {
    button.textContent = translations[currentLanguage].copy_button;
  }, 2400);
});

document.querySelector('#current-year').textContent = String(new Date().getFullYear());
translatePage('en');
setDateMinimum();
