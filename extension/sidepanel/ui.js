(async () => {
  const vinInput = document.getElementById('vin');
  const makeSelect = document.getElementById('make');
  const searchBtn = document.getElementById('searchBtn');
  const historyBtn = document.getElementById('historyBtn');
  const batchBtn = document.getElementById('batchBtn');
  const progress = document.getElementById('progress');
  const resultsDiv = document.getElementById('results');
  const historyDiv = document.getElementById('history');

  function clearResults() {
    resultsDiv.innerHTML = '';
  }

  function renderResult(item) {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `<h3>${item.make.toUpperCase()} | ${item.vin}</h3>` +
      `<p>車名: ${item.carName || '不明'}</p>` +
      `<p>グレード: ${item.grade || '不明'}</p>` +
      (item.year ? `<p>年式: ${item.year}</p>` : '') +
      (item.message ? `<p class="error">${item.message}</p>` : '');
    resultsDiv.appendChild(card);
  }

  async function fetchGrade(vin, make) {
    progress.style.display = 'block';
    resultsDiv.innerHTML = '';
    historyDiv.style.display = 'none';
    try {
      const response = await chrome.runtime.sendMessage({ type: 'fetchGrade', vin, make });
      if (response && response.results) {
        response.results.forEach(renderResult);
      } else {
        renderResult({ vin, make, message: response.error || '検索に失敗しました' });
      }
    } catch (err) {
      renderResult({ vin, make, message: err.message });
    } finally {
      progress.style.display = 'none';
    }
  }

  async function showHistory() {
    resultsDiv.innerHTML = '';
    historyDiv.innerHTML = '';
    const items = await chrome.runtime.sendMessage({ type: 'getHistory' });
    if (items && items.length) {
      historyDiv.style.display = 'block';
      items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `<h3>${item.make.toUpperCase()} | ${item.vin}</h3>` +
          `<p>車名: ${item.carName || '不明'}</p>` +
          `<p>グレード: ${item.grade || '不明'}</p>` +
          (item.date ? `<p>取得日: ${new Date(item.date).toLocaleString()}</p>` : '');
        historyDiv.appendChild(card);
      });
    } else {
      historyDiv.style.display = 'block';
      historyDiv.innerHTML = '<p>履歴がありません</p>';
    }
  }

  searchBtn.addEventListener('click', async () => {
    const vin = vinInput.value.trim().toUpperCase();
    const make = makeSelect.value || null;
    if (!vin) {
      alert('車体番号を入力してください');
      return;
    }
    await fetchGrade(vin, make);
  });

  historyBtn.addEventListener('click', showHistory);

  batchBtn.addEventListener('click', async () => {
    const multi = prompt('複数のVINを改行区切りで入力してください：');
    if (!multi) return;
    const vins = multi.split(/\n+/).map(v => v.trim()).filter(Boolean);
    for (const vin of vins) {
      await fetchGrade(vin, null);
    }
  });
})();
