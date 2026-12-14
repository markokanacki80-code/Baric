const SHEET_NAME = 'Ponude pomoći';
const SCRIPT_PROPERTY_SHEET_ID = 'BARIC_SPREADSHEET_ID';
const HEADERS = [
  'Datum prijave',
  'Ime',
  'Mesto',
  'Vrsta pomoći',
  'Broj osoba',
  'Detalji ponude',
  'Kontakt'
];

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Baric — pomoć koja stiže do ljudi')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function getListings() {
  const sheet = getOrCreateSheet_();
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return [];

  const rows = sheet.getRange(2, 1, lastRow - 1, HEADERS.length).getDisplayValues();
  return rows.reverse().map(function (row, index) {
    return {
      id: lastRow - index,
      date: row[0],
      name: row[1],
      city: row[2],
      type: row[3],
      people: row[4],
      details: row[5],
      contact: row[6]
    };
  }).filter(function (listing) {
    return listing.name && listing.city && listing.contact;
  });
}

function submitListing(form) {
  if (!form || typeof form !== 'object') {
    throw new Error('Uneti podaci nisu ispravni.');
  }

  const listing = {
    name: cleanField_(form.name, 80),
    city: cleanField_(form.city, 80),
    type: cleanField_(form.type, 40),
    people: cleanField_(form.people, 3),
    details: cleanField_(form.details, 600),
    contact: cleanField_(form.contact, 120)
  };
  const allowedTypes = ['Smeštaj', 'Hrana', 'Prevoz', 'Odeća i potrepštine', 'Drugo'];

  if (!listing.name || !listing.city || !listing.contact ||
      allowedTypes.indexOf(listing.type) === -1 ||
      (listing.people && !/^\d{1,3}$/.test(listing.people)) ||
      !isValidContact_(listing.contact)) {
    throw new Error('Proverite obavezna polja i izabranu vrstu pomoći.');
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    getOrCreateSheet_().appendRow([
      new Date(),
      safeCell_(listing.name),
      safeCell_(listing.city),
      safeCell_(listing.type),
      safeCell_(listing.people),
      safeCell_(listing.details),
      safeCell_(listing.contact)
    ]);
  } finally {
    lock.releaseLock();
  }

  return { success: true };
}

function getOrCreateSheet_() {
  const properties = PropertiesService.getScriptProperties();
  const savedId = properties.getProperty(SCRIPT_PROPERTY_SHEET_ID);
  let spreadsheet;

  if (savedId) {
    try {
      spreadsheet = SpreadsheetApp.openById(savedId);
    } catch (error) {
      throw new Error('Sačuvana Google Sheets tabela nije dostupna. Proverite da nije obrisana ili da nalog ima pristup.');
    }
  } else {
    spreadsheet = SpreadsheetApp.create('Baric — registar pomoći');
    properties.setProperty(SCRIPT_PROPERTY_SHEET_ID, spreadsheet.getId());
  }

  let sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = spreadsheet.getSheets()[0].setName(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.autoResizeColumns(1, HEADERS.length);
  }
  return sheet;
}

function cleanField_(value, maxLength) {
  if (typeof value !== 'string') return '';
  return value.trim().replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').slice(0, maxLength);
}

function isValidContact_(value) {
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  const phone = /^\+?[0-9][0-9\s().-]{5,23}$/.test(value);
  return email || phone;
}

function safeCell_(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}
