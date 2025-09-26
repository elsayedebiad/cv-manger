# دليل نشر نظام إدارة السير الذاتية على Hostinger

## 🔧 الخطوة 1: إعداد المشروع للإنتاج

### 1.1 تحديث package.json
```json
{
  "scripts": {
    "build": "next build",
    "start": "next start -p 3000",
    "export": "next export"
  }
}
```

### 1.2 إنشاء ملف .env.production
```env
# Database
DATABASE_URL="mysql://username:password@localhost:3306/database_name"

# NextAuth
NEXTAUTH_URL="https://yourdomain.com"
NEXTAUTH_SECRET="your-secret-key-here"

# App Settings
NODE_ENV="production"
```

## 🗄️ الخطوة 2: تحضير قاعدة البيانات

### 2.1 تحديث schema.prisma للـ MySQL
```prisma
datasource db {
  provider = "mysql"
  url      = env("DATABASE_URL")
}
```

### 2.2 إنشاء قاعدة بيانات MySQL في Hostinger
1. اذهب إلى cPanel
2. اختر "MySQL Databases"
3. أنشئ قاعدة بيانات جديدة
4. أنشئ مستخدم وأعطه صلاحيات كاملة

## 📤 الخطوة 3: رفع المشروع

### 3.1 عبر Git (الطريقة المفضلة)
```bash
# في Hostinger Terminal
git clone https://github.com/yourusername/cv-management.git
cd cv-management
npm install
npm run build
```

### 3.2 عبر FTP
1. استخدم FileZilla أو أي FTP client
2. ارفع جميع الملفات إلى public_html
3. تأكد من رفع node_modules أو قم بـ npm install على الخادم

## ⚙️ الخطوة 4: إعداد Node.js في Hostinger

### 4.1 تفعيل Node.js
1. اذهب إلى cPanel
2. اختر "Node.js App"
3. اختر "Create Application"
4. اختر Node.js version (18.x أو أحدث)
5. اختر المجلد (public_html)

### 4.2 إعداد متغيرات البيئة
في Node.js App settings:
- DATABASE_URL: mysql://user:pass@localhost:3306/dbname
- NEXTAUTH_SECRET: your-secret-key
- NODE_ENV: production

## 🔗 الخطوة 5: ربط الدومين

### 5.1 في Hostinger Control Panel
1. اذهب إلى "Domains"
2. اختر "Manage" للدومين الخاص بك
3. تأكد من توجيه DNS إلى الخادم الصحيح

### 5.2 إعداد SSL
1. في cPanel، اذهب إلى "SSL/TLS"
2. اختر "Let's Encrypt" (مجاني)
3. فعل SSL للدومين

## 🧪 الخطوة 6: اختبار النظام

### 6.1 تشغيل Migration
```bash
npx prisma migrate deploy
npx prisma generate
```

### 6.2 إنشاء مستخدم admin أولي
```bash
node scripts/create-super-admin.js
```

## 🚨 مشاكل شائعة وحلولها

### مشكلة 1: خطأ في قاعدة البيانات
```bash
# تأكد من صحة DATABASE_URL
npx prisma db push
```

### مشكلة 2: خطأ في البناء
```bash
# امسح cache وأعد البناء
rm -rf .next
npm run build
```

### مشكلة 3: مشكلة في الصلاحيات
```bash
# تأكد من صلاحيات المجلدات
chmod -R 755 public_html/
```

## 📝 ملاحظات مهمة

1. **النسخ الاحتياطي**: اعمل backup لقاعدة البيانات قبل النشر
2. **الأمان**: غير جميع كلمات المرور الافتراضية
3. **المراقبة**: راقب logs الخادم للأخطاء
4. **التحديثات**: استخدم Git للتحديثات المستقبلية

## 🔄 تحديث المشروع مستقبلاً

```bash
# سحب التحديثات
git pull origin main

# تحديث Dependencies
npm install

# إعادة البناء
npm run build

# إعادة تشغيل التطبيق
pm2 restart cv-management
```
