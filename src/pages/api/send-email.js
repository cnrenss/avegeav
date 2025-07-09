import nodemailer from 'nodemailer';

export default async function handler(req, res) {
    console.log('API çağrıldı, method:', req.method);
    console.log('Gelen data:', req.body);

    if (req.method !== 'POST') {
        return res.status(405).json({message: 'Sadece POST isteği kabul edilir.'});
    }

    const {name, email, phone, subject, message} = req.body;
    console.log('Parse edilen data:', {name, email, phone, subject, message});

    if (!name || !email || !phone || !subject || !message) {
        console.log('Zorunlu alan eksik!');
        return res.status(400).json({message: 'Lütfen tüm zorunlu alanları doldurun.'});
    }

    console.log('İsim kontrol ediliyor:', name);
    const nameTrimmed = name.trim();

    const nameRegex = /^[A-Za-zÇĞİÖŞÜçğıöşü\s]+$/;
    if (!nameRegex.test(nameTrimmed)) {
        console.log('İsimde geçersiz karakter!');
        return res.status(400).json({message: 'İsim ve soyisim sadece harf içermelidir.'});
    }

    const nameWords = nameTrimmed.split(' ').filter(word => word.length > 0);
    if (nameWords.length < 2) {
        console.log('İsim ve soyisim eksik!');
        return res.status(400).json({message: 'Lütfen hem isim hem soyisim yazınız.'});
    }

    const hasShortWord = nameWords.some(word => word.length < 2);
    if (hasShortWord) {
        console.log('Çok kısa isim/soyisim!');
        return res.status(400).json({message: 'İsim ve soyisim en az 2 harfli olmalıdır.'});
    }

    if (nameTrimmed.length < 5 || nameTrimmed.length > 50) {
        console.log('İsim uzunluk hatası!');
        return res.status(400).json({message: 'İsim ve soyisim 5-50 karakter arasında olmalıdır.'});
    }

    console.log('E-posta kontrol ediliyor:', email);
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email.trim())) {
        console.log('E-posta formatı geçersiz!');
        return res.status(400).json({message: 'Lütfen geçerli bir e-posta adresi girin.'});
    }

    if (email.length > 100) {
        console.log('E-posta çok uzun!');
        return res.status(400).json({message: 'E-posta adresi çok uzun.'});
    }

    console.log('Telefon kontrol ediliyor:', phone);
    const phoneClean = phone.replace(/\s/g, '');

    const phoneRegex = /^05[0-9]{9}$/;
    if (!phoneRegex.test(phoneClean)) {
        console.log('Telefon formatı geçersiz!');
        return res.status(400).json({message: 'Telefon numarası 05 ile başlamalı ve 11 haneli olmalıdır.'});
    }

    console.log('Konu kontrol ediliyor:', subject);
    const subjectTrimmed = subject.trim();

    if (subjectTrimmed.length < 5) {
        console.log('Konu çok kısa!');
        return res.status(400).json({message: 'Konu en az 5 karakter olmalıdır.'});
    }

    if (subjectTrimmed.length > 25) {
        console.log('Konu çok uzun!');
        return res.status(400).json({message: 'Konu en fazla 25 karakter olmalıdır.'});
    }

    const subjectRegex = /^[A-Za-zÇĞİÖŞÜçğıöşü0-9\s.,!?-]+$/;
    if (!subjectRegex.test(subjectTrimmed)) {
        console.log('Konu geçersiz karakter içeriyor!');
        return res.status(400).json({message: 'Konu sadece harf, rakam ve temel noktalama işaretleri içerebilir.'});
    }

    console.log('Mesaj kontrol ediliyor:', message);
    const messageTrimmed = message.trim();

    if (messageTrimmed.length < 10) {
        console.log('Mesaj çok kısa!');
        return res.status(400).json({message: 'Mesaj en az 10 karakter olmalıdır.'});
    }

    if (messageTrimmed.length > 1000) {
        console.log('Mesaj çok uzun!');
        return res.status(400).json({message: 'Mesaj en fazla 1000 karakter olmalıdır.'});
    }

    console.log('Spam kontrolleri yapılıyor...');

    const urlRegex = /(https?:\/\/[^\s]+|www\.[^\s]+|\b[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}\b)/gi;
    if (urlRegex.test(messageTrimmed)) {
        console.log('Mesajda link tespit edildi!');
        return res.status(400).json({message: 'Mesajınızda link veya web adresi bulunmamalıdır.'});
    }

    const words = messageTrimmed.toLowerCase().split(/\s+/);
    const wordCount = {};
    words.forEach(word => {
        if (word.length > 2) {
            wordCount[word] = (wordCount[word] || 0) + 1;
        }
    });

    const maxWordRepeat = Math.max(...Object.values(wordCount));
    if (maxWordRepeat > 5) {
        console.log('Aşırı kelime tekrarı tespit edildi!');
        return res.status(400).json({message: 'Aynı kelimeyi çok fazla tekrar etmeyiniz.'});
    }

    const upperCaseCount = (messageTrimmed.match(/[A-ZÇĞİÖŞÜ]/g) || []).length;
    const upperCaseRatio = upperCaseCount / messageTrimmed.length;
    if (upperCaseRatio > 0.7) {
        console.log('Çok fazla büyük harf!');
        return res.status(400).json({message: 'Lütfen normal yazım kullanınız. Çok fazla büyük harf kullanmayınız.'});
    }

    const specialCharRegex = /[!@#$%^&*()_+=[\]{}|;':"<>?,.]{5,}/;
    if (specialCharRegex.test(messageTrimmed)) {
        console.log('Aşırı özel karakter kullanımı!');
        return res.status(400).json({message: 'Çok fazla özel karakter kullanmayınız.'});
    }

    console.log('Tüm validasyonlar geçti, mail gönderiliyor...');

    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
    });

    try {
        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: 'cnrenss@gmail.com',
            subject: `İletişim Formu Dolduruldu:: ${subjectTrimmed}`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <h2 style="color: #CA8A04; border-bottom: 2px solid #CA8A04; padding-bottom: 10px;">
                        Avcı Hukuk & Danışmanlık İletişim Formu Detayları
                    </h2>
                    
                    <div style="background-color: #f9f9f9; padding: 20px; border-radius: 8px; margin: 20px 0;">
                        <table style="width: 100%; border-collapse: collapse;">
                            <tr>
                                <td style="padding: 8px; font-weight: bold; color: #333;">Ad Soyad:</td>
                                <td style="padding: 8px; color: #666;">${nameTrimmed}</td>
                            </tr>
                            <tr style="background-color: #fff;">
                                <td style="padding: 8px; font-weight: bold; color: #333;">E-posta:</td>
                                <td style="padding: 8px; color: #666;">${email.trim()}</td>
                            </tr>
                            <tr>
                                <td style="padding: 8px; font-weight: bold; color: #333;">Telefon:</td>
                                <td style="padding: 8px; color: #666;">${phone}</td>
                            </tr>
                            <tr style="background-color: #fff;">
                                <td style="padding: 8px; font-weight: bold; color: #333;">Konu:</td>
                                <td style="padding: 8px; color: #666;">${subjectTrimmed}</td>
                            </tr>
                        </table>
                    </div>
                    
                    <div style="background-color: #fff; padding: 20px; border-left: 4px solid #CA8A04; margin: 20px 0;">
                        <h3 style="color: #333; margin-top: 0;">Mesaj İçeriği:</h3>
                        <p style="color: #666; line-height: 1.6; white-space: pre-wrap;">${messageTrimmed}</p>
                    </div>
                    
                    <div style="text-align: center; padding: 20px; background-color: #f0f0f0; border-radius: 8px; margin-top: 20px;">
                        <p style="color: #888; font-size: 12px; margin: 0;">
                            Bu mesaj website (www.avcıhukuk.av.tr/contact) iletişim formundan gönderilmiştir.<br>
                            Gönderim Zamanı: ${new Date().toLocaleString('tr-TR')}
                        </p>
                    </div>
                </div>
            `,

        });

        console.log('Mail başarıyla gönderildi!');
        return res.status(200).json({message: 'Mesajınız başarıyla gönderildi!'});

    } catch (error) {
        console.error("Mail gönderme hatası:", error);
        return res.status(500).json({message: 'Mail gönderilirken bir hata oluştu. Lütfen tekrar deneyin.'});
    }
}
