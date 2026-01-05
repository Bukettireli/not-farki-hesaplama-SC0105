# 📊 Okul Başarı Ölçüm Sistemi

Sınıflardaki en yüksek ve en düşük not arasındaki farkı hesaplayarak başarı dağılımını analiz eden sistem.

## 🎯 Amaç

Sınıflardaki not farkını ölçerek:
- Sınıfın homojenliğini değerlendirme
- Öğretmen etkinliğini ölçme
- Zaman içindeki başarı değişimini takip etme

## 📋 Özellikler

- ✅ En yüksek ve en düşük not farkını hesaplama
- ✅ Sınıf bazlı detaylı istatistikler
- ✅ Görsel grafik ile karşılaştırma
- ✅ Ortalama, min, max değerleri
- ✅ Responsive tasarım

## 🧮 Hesaplama
```javascript
Örnek: [85, 92, 78, 95, 88]
En Yüksek: 95
En Düşük: 78
Fark: 95 - 78 = 17
```

## 🚀 Kurulum

1. Projeyi klonlayın:
```bash
git clone https://github.com/KULLANICI_ADINIZ/not-farki-hesaplama-SC0105.git
```

2. Proje klasörüne gidin:
```bash
cd not-farki-hesaplama-SC0105
```

3. `index.html` dosyasını tarayıcınızda açın

## 💻 Kullanım

### Tarayıcıda:
1. Sınıf adını girin (Örn: 9-A)
2. Notları virgülle ayırarak girin (Örn: 85, 92, 78, 95)
3. "Ekle" butonuna tıklayın
4. Veya "🎲 5 Örnek Sınıf Ekle" ile test edin

### Node.js'te:
```javascript
const difMaxMin = require('./script.js');

const notlar = [85, 92, 78, 95, 88, 76, 90];
const fark = difMaxMin(notlar);
console.log('Not Farkı:', fark); 
```

## 📁 Proje Yapısı
```
not-farki-hesaplama/
├── index.html      # Ana HTML dosyası
├── script.js       # JavaScript hesaplama mantığı
├── style.css       # Stil dosyası
├── README.md       # Proje dokümantasyonu
├── .gitignore      # Git ignore dosyası
└── LICENSE         # Lisans dosyası
```

## 🔧 Fonksiyon: difMaxMin(notlar)

**Parametreler:**
- `notlar` (number[]): Not listesi

**Dönüş Değeri:**
- (number): En büyük ve en küçük not arasındaki fark

**Örnekler:**
```javascript
difMaxMin([85, 92, 78, 95, 88]);  
difMaxMin([50, 100]);                 
difMaxMin([85]);                      
difMaxMin([]);                        
difMaxMin([95, 70, 88, 92, 75]);     
```

## 📊 Yorumlama Tablosu

| Not Farkı | Değerlendirme | Durum |
|-----------|---------------|-------|
| 0-10      | Çok homojen   | ✅ Mükemmel |
| 11-20     | Homojen       | ✅ İyi |
| 21-30     | Orta dağılım  | ⚠️ Normal |
| 31-40     | Heterojen     | ⚠️ Dikkat |
| 40+       | Çok heterojen | ❌ Müdahale gerekli |

## 🧪 Test Senaryoları
```javascript

difMaxMin([85, 88, 90, 87, 89]);  

difMaxMin([50, 95, 60, 90, 55]);  

difMaxMin([85, 85, 85, 85]);      

difMaxMin([85.5, 92.3, 78.7]);  
```

## 📈 Karşılaştırma Örneği
```javascript
const sinif9A = difMaxMin([85, 88, 90, 87, 89]); 
const sinif9B = difMaxMin([50, 95, 60, 90, 55]); 
```

## 🐛 Hata Durumları
```javascript
difMaxMin([]);          
difMaxMin([85]);        
difMaxMin(null);        
difMaxMin(undefined);   
```

## 🤝 Katkıda Bulunma

1. Bu depoyu fork edin
2. Yeni bir branch oluşturun (`git checkout -b yeni-ozellik`)
3. Değişikliklerinizi commit edin (`git commit -am 'Yeni özellik eklendi'`)
4. Branch'inizi push edin (`git push origin yeni-ozellik`)
5. Pull Request oluşturun

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## 👨‍💻 Geliştirici

**İsminiz**
- GitHub: [@kullanici-adiniz](https://github.com/kullanici-adiniz)

## 🌟 Teşekkürler

Bu projeyi beğendiyseniz ⭐ vermeyi unutmayın!

---

**Not:** Bu proje okul başarı analizi için geliştirilmiştir.
```

---

### **5. .gitignore**
```
# Node modules
node_modules/

# OS files
.DS_Store
Thumbs.db

# IDE
.vscode/
.idea/

# Logs
*.log

# Test files
test/
*.test.js
```

---

### **6. LICENSE**
```
MIT License

Copyright (c) 2025 İsminiz

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.