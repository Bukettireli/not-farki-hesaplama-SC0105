function difMaxMin(notlar) {
    
    if (!notlar || notlar.length < 2) {
      return 0;
    }

    const siraliNotlar = [...notlar].sort((a, b) => a - b);
  
    const enKucuk = siraliNotlar[0];
    const enBuyuk = siraliNotlar[siraliNotlar.length - 1];
  
    
    return enBuyuk - enKucuk;
  }
  

  let siniflar = [];
  
  function sinifEkle() {
    const sinifAdi = document.getElementById('sinif-adi').value.trim();
    const notlarInput = document.getElementById('notlar-input').value.trim();
    
    if (sinifAdi === '' || notlarInput === '') {
      alert('Lütfen sınıf adı ve notları girin!');
      return;
    }
 
    const notlar = notlarInput.split(',').map(n => parseFloat(n.trim())).filter(n => !isNaN(n));
    
    if (notlar.length < 2) {
      alert('En az 2 not girmelisiniz!');
      return;
    }
    
    
    const fark = difMaxMin(notlar);
    const enKucuk = Math.min(...notlar);
    const enBuyuk = Math.max(...notlar);
    const ortalama = notlar.reduce((a, b) => a + b, 0) / notlar.length;
    
    siniflar.push({
      ad: sinifAdi,
      notlar: notlar,
      fark: fark,
      enKucuk: enKucuk,
      enBuyuk: enBuyuk,
      ortalama: ortalama
    });
    
    document.getElementById('sinif-adi').value = '';
    document.getElementById('notlar-input').value = '';
    
    sinifListesiniGuncelle();
    istatistikleriGuncelle();
  }
  
  function sinifListesiniGuncelle() {
    const liste = document.getElementById('sinif-listesi');
    liste.innerHTML = '';
    
    siniflar.forEach((sinif, index) => {
      const item = document.createElement('div');
      item.className = 'sinif-item';
      
      item.innerHTML = `
        <div class="sinif-header">
          <h3>${sinif.ad}</h3>
          <button onclick="sinifSil(${index})" class="sil-btn">🗑️</button>
        </div>
        <div class="sinif-detay">
          <div class="detay-kart">
            <div class="detay-baslik">Öğrenci Sayısı</div>
            <div class="detay-deger">${sinif.notlar.length}</div>
          </div>
          <div class="detay-kart">
            <div class="detay-baslik">En Düşük Not</div>
            <div class="detay-deger">${sinif.enKucuk.toFixed(1)}</div>
          </div>
          <div class="detay-kart">
            <div class="detay-baslik">En Yüksek Not</div>
            <div class="detay-deger">${sinif.enBuyuk.toFixed(1)}</div>
          </div>
          <div class="detay-kart fark">
            <div class="detay-baslik">Not Farkı</div>
            <div class="detay-deger">${sinif.fark.toFixed(1)}</div>
          </div>
          <div class="detay-kart">
            <div class="detay-baslik">Ortalama</div>
            <div class="detay-deger">${sinif.ortalama.toFixed(1)}</div>
          </div>
        </div>
        <div class="notlar-listesi">
          <strong>Notlar:</strong> ${sinif.notlar.sort((a, b) => b - a).join(', ')}
        </div>
      `;
      
      liste.appendChild(item);
    });
  }
  
  function sinifSil(index) {
    siniflar.splice(index, 1);
    sinifListesiniGuncelle();
    istatistikleriGuncelle();
  }
  
  function istatistikleriGuncelle() {
    if (siniflar.length === 0) {
      document.getElementById('toplam-sinif').textContent = '0';
      document.getElementById('ortalama-fark').textContent = '0.0';
      document.getElementById('en-buyuk-fark').textContent = '0.0';
      return;
    }
    
    const toplamSinif = siniflar.length;
    const ortalama = siniflar.reduce((sum, s) => sum + s.fark, 0) / siniflar.length;
    const enBuyukFark = Math.max(...siniflar.map(s => s.fark));
    
    document.getElementById('toplam-sinif').textContent = toplamSinif;
    document.getElementById('ortalama-fark').textContent = ortalama.toFixed(1);
    document.getElementById('en-buyuk-fark').textContent = enBuyukFark.toFixed(1);
   
    grafikGuncelle();
  }
  
  function grafikGuncelle() {
    const grafikContainer = document.getElementById('grafik-container');
    grafikContainer.innerHTML = '';
    
    if (siniflar.length === 0) {
      grafikContainer.innerHTML = '<p class="bos-mesaj">Henüz sınıf eklenmedi</p>';
      return;
    }
    
    const maxFark = Math.max(...siniflar.map(s => s.fark));
    
    siniflar.forEach(sinif => {
      const barDiv = document.createElement('div');
      barDiv.className = 'grafik-bar';
      
      const yuzde = maxFark > 0 ? (sinif.fark / maxFark * 100) : 0;
      
      barDiv.innerHTML = `
        <div class="bar-label">${sinif.ad}</div>
        <div class="bar-track">
          <div class="bar-fill" style="width: ${yuzde}%">
            <span>${sinif.fark.toFixed(1)}</span>
          </div>
        </div>
      `;
      
      grafikContainer.appendChild(barDiv);
    });
  }
  
  function sifirla() {
    siniflar = [];
    sinifListesiniGuncelle();
    istatistikleriGuncelle();
    document.getElementById('sinif-adi').value = '';
    document.getElementById('notlar-input').value = '';
  }
  
  
  
  
  document.addEventListener('DOMContentLoaded', function() {
    const notlarInput = document.getElementById('notlar-input');
    if (notlarInput) {
      notlarInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
          sinifEkle();
        }
      });
    }
    
    istatistikleriGuncelle();
  });
  
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = difMaxMin;
  }