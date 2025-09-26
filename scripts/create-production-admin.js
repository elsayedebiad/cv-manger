const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')

const prisma = new PrismaClient()

async function createProductionAdmin() {
  try {
    console.log('🔐 إنشاء مستخدم Admin للإنتاج...')

    // بيانات المستخدم الافتراضية - يجب تغييرها
    const adminData = {
      name: 'مدير النظام',
      email: 'admin@yourdomain.com', // غير هذا البريد
      password: 'Admin123!@#', // غير كلمة المرور هذه
      role: 'ADMIN'
    }

    console.log('⚠️  تأكد من تغيير البيانات التالية:')
    console.log('📧 البريد الإلكتروني:', adminData.email)
    console.log('🔑 كلمة المرور:', adminData.password)
    console.log('')

    // التحقق من وجود المستخدم
    const existingAdmin = await prisma.user.findUnique({
      where: { email: adminData.email }
    })

    if (existingAdmin) {
      console.log('❌ المستخدم موجود بالفعل!')
      console.log('💡 لإعادة تعيين كلمة المرور، احذف المستخدم أولاً')
      return
    }

    // تشفير كلمة المرور
    const hashedPassword = await bcrypt.hash(adminData.password, 12)

    // إنشاء المستخدم
    const admin = await prisma.user.create({
      data: {
        name: adminData.name,
        email: adminData.email,
        password: hashedPassword,
        role: adminData.role,
        isActive: true
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true
      }
    })

    console.log('✅ تم إنشاء مستخدم Admin بنجاح!')
    console.log('👤 المستخدم:', admin)
    console.log('')
    console.log('🚨 مهم جداً:')
    console.log('1. غير كلمة المرور فور تسجيل الدخول')
    console.log('2. غير البريد الإلكتروني إلى بريدك الشخصي')
    console.log('3. احذف هذا الـ script بعد الانتهاء')

  } catch (error) {
    console.error('❌ خطأ في إنشاء المستخدم:', error)
    
    if (error.code === 'P2002') {
      console.log('💡 المستخدم موجود بالفعل بهذا البريد الإلكتروني')
    }
  } finally {
    await prisma.$disconnect()
  }
}

// تشغيل الدالة
createProductionAdmin()
