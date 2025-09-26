const fs = require('fs')
const path = require('path')

console.log('🚀 إعداد المشروع للإنتاج...')

// 1. إنشاء ملف .env.production template
const envProductionTemplate = `# إعدادات الإنتاج - استبدل القيم بالقيم الحقيقية

# قاعدة البيانات MySQL
DATABASE_URL="mysql://username:password@localhost:3306/cv_management"

# إعدادات التطبيق
NODE_ENV="production"
NEXTAUTH_URL="https://yourdomain.com"
NEXTAUTH_SECRET="your-very-secure-secret-key-here-change-this"

# إعدادات Google Sheets (اختيارية)
GOOGLE_SHEETS_PRIVATE_KEY=""
GOOGLE_SHEETS_CLIENT_EMAIL=""
GOOGLE_SHEETS_PROJECT_ID=""

# إعدادات الأمان
JWT_SECRET="your-jwt-secret-here"
ENCRYPTION_KEY="your-encryption-key-here"
`

// 2. إنشاء ملف next.config.js للإنتاج
const nextConfigProduction = `/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  experimental: {
    serverComponentsExternalPackages: ['@prisma/client', 'bcryptjs']
  },
  images: {
    domains: ['localhost'],
    unoptimized: true
  },
  env: {
    DATABASE_URL: process.env.DATABASE_URL,
    NEXTAUTH_URL: process.env.NEXTAUTH_URL,
    NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET,
  }
}

module.exports = nextConfig
`

// 3. إنشاء schema.prisma للـ MySQL
const schemaPrismaMySQL = `// Updated Prisma schema for Production (MySQL)
// Supports all fields from the Al-Gaeid CV template

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "mysql"
  url      = env("DATABASE_URL")
}

model User {
  id        Int      @id @default(autoincrement())
  email     String   @unique
  name      String
  password  String
  role      Role     @default(SALES)
  isActive  Boolean  @default(true)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  // Relations
  createdCVs    CV[]           @relation("CVCreatedBy")
  updatedCVs    CV[]           @relation("CVUpdatedBy")
  activities    ActivityLog[]
  sessions      Session[]

  @@map("users")
}

model Session {
  id        Int      @id @default(autoincrement())
  userId    Int
  token     String   @unique
  expiresAt DateTime
  createdAt DateTime @default(now())

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@map("sessions")
}

model CV {
  id              Int    @id @default(autoincrement())
  
  // Basic Information
  fullName        String
  fullNameArabic  String?
  email           String?
  phone           String?
  referenceCode   String?   @unique // Code like EA125
  
  // Employment Details
  monthlySalary   String?
  contractPeriod  String?
  position        String?
  
  // Passport Information
  passportNumber  String?
  passportIssueDate String?
  passportExpiryDate String?
  passportIssuePlace String?
  
  // Personal Information
  nationality     String?
  religion        String?
  dateOfBirth     String?
  placeOfBirth    String?
  livingTown      String?
  maritalStatus   MaritalStatus?
  numberOfChildren Int?
  weight          String?
  height          String?
  complexion      String?
  age             Int?
  
  // Languages and Education
  englishLevel    SkillLevel?
  arabicLevel     SkillLevel?
  
  // Skills and Experiences
  babySitting     SkillLevel?
  childrenCare    SkillLevel?
  tutoring        SkillLevel?
  disabledCare    SkillLevel?
  cleaning        SkillLevel?
  washing         SkillLevel?
  ironing         SkillLevel?
  arabicCooking   SkillLevel?
  sewing          SkillLevel?
  driving         SkillLevel?
  
  // Previous Employment Abroad (JSON format)
  previousEmployment String? @db.Text
  
  // Profile Image
  profileImage    String?
  
  // Video Link
  videoLink       String?
  
  // Legacy fields for backward compatibility
  experience      String? @db.Text
  education       String? @db.Text
  skills          String? @db.Text
  summary         String? @db.Text
  content         String? @db.Text   // Rich text content
  notes           String? @db.Text
  attachments     String? @db.Text   // JSON array of file paths
  
  // System fields
  status          CVStatus  @default(NEW)
  priority        Priority  @default(MEDIUM)
  source          String?   // Manual, Excel, etc.
  
  // Metadata
  createdAt       DateTime  @default(now())
  updatedAt       DateTime  @updatedAt
  createdById     Int
  updatedById     Int?
  
  // Relations
  createdBy       User      @relation("CVCreatedBy", fields: [createdById], references: [id], onDelete: Restrict)
  updatedBy       User?     @relation("CVUpdatedBy", fields: [updatedById], references: [id], onDelete: SetNull)
  activities      ActivityLog[]
  versions        CVVersion[]
  contract        Contract?

  @@map("cvs")
}

model CVVersion {
  id        Int      @id @default(autoincrement())
  cvId      Int
  content   String   @db.Text // Snapshot of CV content
  version   Int
  createdAt DateTime @default(now())
  createdBy Int

  cv CV @relation(fields: [cvId], references: [id], onDelete: Cascade)

  @@unique([cvId, version])
  @@map("cv_versions")
}

model Contract {
  id              Int      @id @default(autoincrement())
  cvId            Int      @unique // Each CV can only have one contract
  identityNumber  String
  contractStartDate DateTime @default(now())
  contractEndDate   DateTime?
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt

  cv CV @relation(fields: [cvId], references: [id], onDelete: Cascade)

  @@map("contracts")
}

model ActivityLog {
  id          Int          @id @default(autoincrement())
  userId      Int
  cvId        Int?
  action      String       // Changed from ActivityType to String for flexibility
  description String       @db.Text
  metadata    Json?        // JSON data
  targetType  String?      // CV, CONTRACT, USER, SYSTEM
  targetId    String?      // ID of the target entity
  targetName  String?      // Name of the target entity
  ipAddress   String?      // IP address of the user
  userAgent   String?      @db.Text // User agent string
  createdAt   DateTime     @default(now())

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)
  cv   CV?  @relation(fields: [cvId], references: [id], onDelete: Cascade)

  @@map("activity_logs")
}

enum Role {
  ADMIN
  SUB_ADMIN
  SALES
}

enum CVStatus {
  NEW
  BOOKED
  HIRED
  REJECTED
  RETURNED
  ARCHIVED
}

enum Priority {
  LOW
  MEDIUM
  HIGH
  URGENT
}

enum MaritalStatus {
  SINGLE
  MARRIED
  DIVORCED
  WIDOWED
}

enum SkillLevel {
  YES
  NO
  WILLING
}

enum ActivityType {
  CV_CREATED
  CV_UPDATED
  CV_DELETED
  CV_STATUS_CHANGED
  CV_EXPORTED
  USER_LOGIN
  USER_LOGOUT
  EXCEL_IMPORT
}
`

try {
  // إنشاء المجلدات إذا لم تكن موجودة
  const scriptsDir = path.join(__dirname)
  if (!fs.existsSync(scriptsDir)) {
    fs.mkdirSync(scriptsDir, { recursive: true })
  }

  // كتابة الملفات
  fs.writeFileSync(path.join(__dirname, '..', '.env.production.template'), envProductionTemplate)
  console.log('✅ تم إنشاء .env.production.template')

  fs.writeFileSync(path.join(__dirname, '..', 'next.config.production.js'), nextConfigProduction)
  console.log('✅ تم إنشاء next.config.production.js')

  fs.writeFileSync(path.join(__dirname, '..', 'prisma', 'schema.mysql.prisma'), schemaPrismaMySQL)
  console.log('✅ تم إنشاء schema.mysql.prisma')

  console.log('\n🎉 تم إعداد المشروع للإنتاج بنجاح!')
  console.log('\n📋 الخطوات التالية:')
  console.log('1. انسخ .env.production.template إلى .env.production وعدل القيم')
  console.log('2. انسخ schema.mysql.prisma إلى schema.prisma (للإنتاج)')
  console.log('3. انسخ next.config.production.js إلى next.config.js (للإنتاج)')
  console.log('4. ارفع المشروع على Hostinger')

} catch (error) {
  console.error('❌ خطأ في إعداد المشروع:', error.message)
}
