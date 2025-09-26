# 🚀 دليل نشر نظام إدارة السير الذاتية على Hostinger

## 📋 الخطوات السريعة

### 1️⃣ إعداد المشروع محلياً
```bash
# تشغيل إعداد الإنتاج
npm run production:setup

# إنشاء ملف البيئة
cp .env.production.template .env.production
# عدل القيم في .env.production

# إعداد قاعدة البيانات للإنتاج
cp prisma/schema.mysql.prisma prisma/schema.prisma
cp next.config.production.js next.config.js

# بناء المشروع
npm run build
```

### 2️⃣ إعداد Hostinger

#### A. إنشاء قاعدة بيانات MySQL
1. اذهب إلى **cPanel** في Hostinger
2. اختر **"MySQL Databases"**
3. أنشئ قاعدة بيانات: `cv_management`
4. أنشئ مستخدم وأعطه صلاحيات كاملة
5. احفظ بيانات الاتصال

#### B. تفعيل Node.js
1. في cPanel، اختر **"Node.js App"**
2. اضغط **"Create Application"**
3. اختر Node.js version **18.x** أو أحدث
4. Document Root: `public_html`
5. Application Root: `public_html`
6. Application URL: `/` (للدومين الرئيسي)

### 3️⃣ رفع المشروع

#### الطريقة الأولى: Git (مفضلة)
```bash
# في Hostinger Terminal
cd public_html
git clone https://github.com/yourusername/cv-management.git .
npm install
npm run build
```

#### الطريقة الثانية: FTP
1. استخدم **FileZilla** أو **cPanel File Manager**
2. ارفع جميع ملفات المشروع إلى `public_html`
3. في Terminal:
```bash
cd public_html
npm install
npm run build
```

### 4️⃣ إعداد متغيرات البيئة

في **Node.js App** في cPanel، أضف:
```
DATABASE_URL=mysql://username:password@localhost:3306/cv_management
NODE_ENV=production
NEXTAUTH_URL=https://yourdomain.com
NEXTAUTH_SECRET=your-very-secure-secret-key
```

### 5️⃣ إعداد قاعدة البيانات
```bash
# في Terminal
npm run production:generate
npm run production:migrate

# إنشاء مستخدم admin
npm run production:admin
```

### 6️⃣ تشغيل التطبيق
```bash
# تشغيل التطبيق
npm start

# أو باستخدام PM2 (مفضل)
npm install -g pm2
pm2 start npm --name "cv-management" -- start
pm2 save
pm2 startup
```

## 🔧 إعدادات إضافية

### SSL Certificate
1. في cPanel → **SSL/TLS**
2. اختر **"Let's Encrypt"** (مجاني)
3. فعل SSL للدومين

### إعداد .htaccess (إذا لزم الأمر)
```apache
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# Node.js app
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*)$ /index.js [L]
```

## 🚨 مشاكل شائعة وحلولها

### مشكلة: خطأ في قاعدة البيانات
```bash
# تحقق من DATABASE_URL
echo $DATABASE_URL

# إعادة تشغيل migration
npx prisma db push --force-reset
npm run production:migrate
```

### مشكلة: خطأ في البناء
```bash
# مسح cache
rm -rf .next node_modules
npm install
npm run build
```

### مشكلة: خطأ في الصلاحيات
```bash
# إعطاء صلاحيات
chmod -R 755 public_html/
chown -R username:username public_html/
```

### مشكلة: التطبيق لا يعمل
```bash
# تحقق من logs
pm2 logs cv-management

# إعادة تشغيل
pm2 restart cv-management
```

## 📊 مراقبة التطبيق

### استخدام PM2
```bash
# عرض حالة التطبيقات
pm2 status

# عرض logs
pm2 logs

# مراقبة الموارد
pm2 monit

# إعادة تشغيل عند تغيير الملفات
pm2 start npm --name "cv-management" --watch -- start
```

## 🔄 تحديث التطبيق

```bash
# سحب التحديثات
git pull origin main

# تحديث dependencies
npm install

# إعادة بناء
npm run build

# إعادة تشغيل
pm2 restart cv-management
```

## 🔐 الأمان

### تغيير كلمات المرور الافتراضية
1. غير كلمة مرور المستخدم Admin
2. غير NEXTAUTH_SECRET
3. غير كلمة مرور قاعدة البيانات

### نسخ احتياطية
```bash
# نسخة احتياطية من قاعدة البيانات
mysqldump -u username -p cv_management > backup.sql

# نسخة احتياطية من الملفات
tar -czf backup.tar.gz public_html/
```

## 📞 الدعم

إذا واجهت مشاكل:
1. تحقق من logs: `pm2 logs`
2. تحقق من حالة قاعدة البيانات
3. تأكد من صحة متغيرات البيئة
4. راجع documentation الخاص بـ Hostinger

---

## ✅ قائمة التحقق النهائية

- [ ] تم إنشاء قاعدة بيانات MySQL
- [ ] تم رفع جميع الملفات
- [ ] تم تثبيت dependencies
- [ ] تم بناء المشروع
- [ ] تم إعداد متغيرات البيئة
- [ ] تم تشغيل migrations
- [ ] تم إنشاء مستخدم admin
- [ ] تم تفعيل SSL
- [ ] تم اختبار التطبيق
- [ ] تم إعداد PM2
- [ ] تم تغيير كلمات المرور الافتراضية

🎉 **مبروك! تطبيقك الآن يعمل على الإنترنت!**
