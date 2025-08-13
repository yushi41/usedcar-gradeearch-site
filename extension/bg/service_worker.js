importScripts('chrome-extension://__MSG_@@extension_id__/lib/wmi.js');

importScripts('chrome-extension://__MSG_@@extension_id__/lib/storage.js');

// note: dynamic import cannot be used in service worker. We'll use importScripts.

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'fetchGrade') {
    handleFetchGrade(message.vin, message.make).then(sendResponse);
    return true; // indicates async response
  }
  if (message.type === 'getHistory') {
    getHistory().then(sendResponse);
    return true;
  }
});

async function handleFetchGrade(vin, make) {
  const detected = make || detectMakeByWMI(vin);
  const resultList = [];
  if (!detected) {
    return { error: 'メーカーが判定できませんでした。手動で選択してください。' };
  }
  // Dispatch to manufacturer-specific handler
  try {
    let result;
    switch (detected) {
      case 'toyota':
        result = await fetchToyota(vin);
        break;
      case 'honda':
        result = await fetchHonda(vin);
        break;
      case 'mazda':
        result = await fetchMazda(vin);
        break;
      case 'nissan':
        result = await fetchNissan(vin);
        break;
      case 'subaru':
        result = await fetchSubaru(vin);
        break;
      case 'suzuki':
        result = await fetchSuzuki(vin);
        break;
      case 'mitsubishi':
        result = await fetchMitsubishi(vin);
        break;
      case 'daihatsu':
        result = await fetchDaihatsu(vin);
        break;
      default:
        return { error: `${detected}に未対応です` };
    }
    // result could be an array (multiple candidates)
    const results = Array.isArray(result) ? result : [result];
    for (const res of results) {
      await saveResult({ ...res, vin, make: detected, date: Date.now() });
    }
    return { results };
  } catch (err) {
    return { error: err.message };
  }
}

// 以下、各メーカー用のダミー実装
async function fetchToyota(vin) {
  // TODO: implement navigation & scraping logic for Toyota.
  // For now, return dummy data.
  return { carName: 'トヨタ車', grade: 'X', year: '2021' };
}
async function fetchHonda(vin) {
  return { carName: 'ホンダ車', grade: 'G', year: '2020' };
}
async function fetchMazda(vin) {
  return { carName: 'マツダ車', grade: 'S', year: '2019' };
}
async function fetchNissan(vin) {
  return { carName: '日産車', grade: 'R', year: '2018' };
}
async function fetchSubaru(vin) {
  return { carName: 'スバル車', grade: 'STD', year: '2020' };
}
async function fetchSuzuki(vin) {
  return { carName: 'スズキ車', grade: 'XL', year: '2017' };
}
async function fetchMitsubishi(vin) {
  return { carName: '三菱車', grade: 'M', year: '2016' };
}
async function fetchDaihatsu(vin) {
  return { carName: 'ダイハツ車', grade: 'EX', year: '2015' };
}
