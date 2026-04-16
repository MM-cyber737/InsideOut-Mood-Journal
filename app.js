const moodForm = document.getElementById('moodForm');
const resultPage = document.getElementById('resultPage');

// 1. Təqvimdə gələcək tarixləri seçilməz (boz) edirik
const today = new Date().toISOString().split('T')[0];
const dateInput = document.getElementById('date');
if (dateInput){
    dateInput.max = today;

} 

// Inside Out Personajları və Məsləhətlər Bazası
const aiDatabase = {
    joy: {
        charName: "Joy (Sevinc)",
        img: "https://i.ibb.co/v6s8F2JX/joy.png", 
        advices: [
            "Bu möhtəşəm enerjini ətrafındakılarla bölüş! 🌟",
            "Gözəl bir anı fotolentə al, gələcəkdə bu günü xatırlayarsan.",
            "Bu gün yeni bir mahnı kəşf etmək üçün əla vaxtdır! 🎶"
        ]
    },
    sadness: {
        charName: "Sadness (Kədər)",
        img: "https://i.ibb.co/3yZXhHyY/Sadness.png",
        advices: [
            "Kədərli olmaq zəiflik deyil, özünə vaxt ayır. 💙",
            "Bir az isti çay iç və sevdiyin bir kitabı oxu.",
            "Bəzən ağlamaq ruhu təmizləyir, sabah yeni bir gündür."
        ]
    },
    anger: {
        charName: "Anger (Qəzəb)",
        img: "https://i.ibb.co/pvLhTf25/anger.png",
        advices: [
            "Dərin nəfəs al və 10-a qədər say. 😤",
            "Bu enerjini idmana və ya yazı yazmağa yönəlt.",
            "Bir stəkan soyuq su iç, hər şey qaydasına düşəcək."
        ]
    },

    fear:{
        charName: "Fear (Qorxu)",
        img: "https://i.ibb.co/tTvhZqY8/fear.png",
        advices: [
            "Düşündüyündən daha cəsuransan! Kiçik addımlarla qorxunun üstünə get",
            "Sakit nəfəs al, hər şey nəzarət altındadır.",
            "Qorxu ehtiyatlı olmaq deməkdir, amma səni dondurmasına icazə vermə."
        ]
    },
    disgust:{
        charName: "Disgust (Tiksinti)",
        img: "https://i.ibb.co/GvcHRXr9/disgust.png",
        advices: [
            "Yüksək standartların olması yaxşıdır, amma bu gün bir az daha elastik ol. 🤢",
            "Ətrafındakı xırda gözəllikləri görməyə çalış.",
            "Mükəmməllik axtarışı səni yormasın, bəzən 'yaxşı' kifayətdir."
        ]
    },
};
    
moodForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // 2. KONKRET YOXLAMA (İstifadəçi əllə 9999 yazsa belə bura tutacaq)
    const inputDate = document.getElementById('date').value;

    if (inputDate > today) {
        alert("Dayan! 🛑 Gələcək tarixi daxil edə bilməzsən. Zəhmət olmasa düzgün tarix seç.");
        return; // Kodun davamını (bazaya yazmağı) qəti şəkildə dayandırır
    }
    // Düyməni "Analiz edilir..." halına salırıq 
    const submitBtn = moodForm.querySelector('button');
    submitBtn.innerText = "AI analiz edir...";
    submitBtn.disabled = true;

    const name = document.getElementById('name').value;
    const mood = document.getElementById('mood').value;


// ---  (BAZAYA GÖNDƏRMƏ) ---
    const formData = new FormData(moodForm);
    fetch('save.php', {
        method: 'POST',
        body: formData
    })
    .then(response => response.text())
    .then(res => {
        // 2 saniyəlik "süni" gözləmə (AI-ı simulyasiya edirik)
   if (res.includes("uğurla yazıldı")) {     
    setTimeout(() => {
         moodForm.parentElement.style.display = 'none';
        resultPage.style.display = 'block';

        const selectedData = aiDatabase[mood];
                // Təsadüfi məsləhət seçirik
        const randomAdvice = selectedData.advices[Math.floor(Math.random() * selectedData.advices.length)];
        document.getElementById('resultTitle').innerText = `Salam, ${name}!Sənin mood personajın: ${selectedData.charName}`;
        document.getElementById('adviceText').innerText = randomAdvice;
        document.getElementById('moodChar').src = selectedData.img;
    }, 2000); 
}else {
            // Əgər xəta varsa (məsələn SQL Injection cəhdi)

    alert("⚠️ SİSTEM XƏTASI (SQL Təhlükəsi ola bilər!):\n\n" + res.replace(/<[^>]*>?/gm, ''));
    
    // Xəta olarsa düyməni yenidən aktiv edirik ki, istifadəçi təkrar cəhd edə bilsin
submitBtn.innerText = "Yenidən cəhd et";
            submitBtn.disabled = false;
}
})
.catch(err => {
        console.log(err);
        alert("Serverlə əlaqə kəsildi.");
        submitBtn.disabled = false;
        submitBtn.innerText = "Submit";
    });

});