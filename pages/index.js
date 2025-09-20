export default function Home() {
  return (
    <>
      <main>
        <section className="section hero">
          <div className="bg bg-bridge" role="img" aria-label="ahlar köprüsü"></div>
          <div className="hero-inner">
            <h1 className="names"><i>Tuğçe <span>&</span> Tayfur</i></h1>
            <p className="lead"><i>Bir ömür boyu sürecek beraberliğimize ilk adımı atarken siz değerli dostlarımızı aramızda görmekten mutluluk duyarız.</i></p>
            <p className="hint">Detaylar için aşağı kaydırınız.</p>
          </div>
        </section>

        <section className="section info">
          <div className="card">
            <h2>Düğün Bilgileri</h2>
            <p><strong>Adres:</strong> Denizköşkler, Dr. Sadık Ahmet Cd. No:35, 34315 Avcılar/İstanbul</p>
            <p><strong>Tarih:</strong> 4 Ekim 2025 Cumartesi</p>
            <p><strong>Saat:</strong> 19:00 &nbsp;|&nbsp; <strong>Nikah:</strong> 19:15</p>
            <a className="btn green" href="https://maps.google.com/?q=Denizköşkler+Dr.+Sadık+Ahmet+Cd.+No:35+Avcılar" target="_blank" rel="noreferrer">Yol Tarifi</a>
            <div className="countdown" id="countdown">-- gün -- saat -- dakika -- saniye</div>
          </div>
        </section>

        <section className="section rsvp">
          <div className="bg bg-isteme" aria-hidden="true"></div>
          <div className="form-area">
            <h2>Katılım Bildirimi</h2>
            <form action="https://formsubmit.co/tt16052025@gmail.com" method="POST" className="rsvp-form">
              <input type="hidden" name="_next" value="/tesekkur" />
              <input type="hidden" name="_captcha" value="false" />
              <input name="Ad Soyad" placeholder="Adınız Soyadınız" required />
              <input name="Katılımcı Sayısı" type="number" min="1" placeholder="Katılımcı Sayısı" required />
              <div className="btn-wrap">
                <button type="submit" className="btn green small">Gönder</button>
              </div>
            </form>
            <p className="note">Form sayfanın en altında yer alır, gönderince teşekkür mesajı gösterilir.</p>
          </div>
        </section>
      </main>

      <script dangerouslySetInnerHTML={{__html:`
        (function(){
          function updateCountdown(){
            const end = new Date('2025-10-04T19:00:00');
            const now = new Date();
            let diff = end - now;
            if(diff <= 0){ document.getElementById('countdown').innerText = 'Bugün!'; return; }
            const d = Math.floor(diff / (1000*60*60*24));
            diff -= d*(1000*60*60*24);
            const h = Math.floor(diff / (1000*60*60));
            diff -= h*(1000*60*60);
            const m = Math.floor(diff / (1000*60));
            diff -= m*(1000*60);
            const s = Math.floor(diff/1000);
            document.getElementById('countdown').innerText = d + ' gün ' + h + ' saat ' + m + ' dakika ' + s + ' saniye';
          }
          updateCountdown(); setInterval(updateCountdown,1000);
        })();
      `}} />
    </>
  )
}