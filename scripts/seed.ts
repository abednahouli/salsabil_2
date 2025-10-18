import { config } from 'dotenv'
import { initializeApp, cert } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'
import { getAuth } from 'firebase-admin/auth'
import { readFileSync } from 'fs'
import { join } from 'path'
import { getSiteConfig } from '../lib/config'

// Load environment variables
config({ path: '.env.local' })

async function seedDatabase() {
  console.log('🌱 Starting database seed...')

  // Initialize Firebase Admin
  const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT_JSON
  if (!serviceAccount) {
    throw new Error('FIREBASE_SERVICE_ACCOUNT_JSON environment variable is required')
  }

  const serviceAccountKey = JSON.parse(serviceAccount)
  const app = initializeApp({
    credential: cert(serviceAccountKey),
  })

  const db = getFirestore(app)
  const auth = getAuth(app)

  try {
    // 1. Create settings from config file
    console.log('📝 Creating settings...')
    const siteConfig = getSiteConfig()
    
    await db.collection('settings').doc('main').set({
      ...siteConfig,
      publishedAt: new Date(),
      publishedBy: 'system',
    })

    await db.collection('settings_draft').doc('main').set({
      ...siteConfig,
      updatedAt: new Date(),
      updatedBy: 'system',
    })

    console.log('✅ Settings created')

    // 2. Create tables
    console.log('🪑 Creating tables...')
    const tables = [
      { name: 'Table 1', capacity: 2, isActive: true },
      { name: 'Table 2', capacity: 2, isActive: true },
      { name: 'Table 3', capacity: 2, isActive: true },
      { name: 'Table 4', capacity: 4, isActive: true },
      { name: 'Table 5', capacity: 4, isActive: true },
      { name: 'Table 6', capacity: 4, isActive: true },
      { name: 'Table 7', capacity: 6, isActive: true },
      { name: 'Table 8', capacity: 8, isActive: true },
    ]

    for (const table of tables) {
      await db.collection('tables').add({
        ...table,
        createdAt: new Date(),
        updatedAt: new Date(),
      })
    }

    console.log('✅ Tables created')

    // 3. Create blackout for next Monday
    console.log('🚫 Creating blackout...')
    const nextMonday = new Date()
    nextMonday.setDate(nextMonday.getDate() + (1 + 7 - nextMonday.getDay()) % 7)
    const blackoutDate = nextMonday.toISOString().split('T')[0]

    await db.collection('blackouts').add({
      title: 'Staff Meeting',
      startDate: blackoutDate,
      endDate: blackoutDate,
      startTime: '15:00',
      endTime: '17:00',
      reason: 'Weekly staff meeting',
      createdAt: new Date(),
      updatedAt: new Date(),
    })

    console.log('✅ Blackout created')

    // 4. Create sample reservations
    console.log('📅 Creating sample reservations...')
    const today = new Date()
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    const sampleReservations = [
      {
        code: 'ABC123',
        customerName: 'John Doe',
        customerEmail: 'john@example.com',
        customerPhone: '+49123456789',
        partySize: 2,
        date: today.toISOString().split('T')[0],
        time: '19:00',
        duration: 90,
        status: 'confirmed',
        specialRequests: 'Window table preferred',
        createdAt: new Date(),
        updatedAt: new Date(),
        confirmedAt: new Date(),
      },
      {
        code: 'DEF456',
        customerName: 'Jane Smith',
        customerEmail: 'jane@example.com',
        customerPhone: '+49123456790',
        partySize: 4,
        date: tomorrow.toISOString().split('T')[0],
        time: '18:30',
        duration: 90,
        status: 'pending',
        specialRequests: 'Birthday celebration',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        code: 'GHI789',
        customerName: 'Mike Johnson',
        customerEmail: 'mike@example.com',
        customerPhone: '+49123456791',
        partySize: 6,
        date: tomorrow.toISOString().split('T')[0],
        time: '20:00',
        duration: 90,
        status: 'confirmed',
        createdAt: new Date(),
        updatedAt: new Date(),
        confirmedAt: new Date(),
      },
    ]

    for (const reservation of sampleReservations) {
      await db.collection('reservations').add(reservation)
    }

    console.log('✅ Sample reservations created')

    // 5. Create admin user
    console.log('👤 Creating admin user...')
    const adminEmail = process.env.ADMIN_EMAIL || 'salsabil.2-salim@web.de'
    const tempPassword = 'TempPassword123!'

    try {
      const userRecord = await auth.createUser({
        email: adminEmail,
        password: tempPassword,
        displayName: 'Admin User',
      })

      await db.collection('adminUsers').doc(userRecord.uid).set({
        uid: userRecord.uid,
        email: adminEmail,
        role: 'admin',
        createdAt: new Date(),
        updatedAt: new Date(),
      })

      console.log('✅ Admin user created')
      console.log(`📧 Admin email: ${adminEmail}`)
      console.log(`🔑 Temporary password: ${tempPassword}`)
      console.log('⚠️  Please change the password after first login!')
    } catch (error: any) {
      if (error.code === 'auth/email-already-exists') {
        console.log('ℹ️  Admin user already exists')
      } else {
        throw error
      }
    }

    // 6. Create audit log entry
    console.log('📋 Creating audit log...')
    await db.collection('auditLogs').add({
      action: 'publish',
      path: '/settings/main',
      diff: {
        before: null,
        after: siteConfig,
      },
      actor: {
        uid: 'system',
        email: 'system@seed',
      },
      at: new Date(),
    })

    console.log('✅ Audit log created')

    console.log('🎉 Database seeded successfully!')
    console.log('')
    console.log('Next steps:')
    console.log('1. Start the development server: pnpm dev')
    console.log('2. Visit http://localhost:3000 to see the site')
    console.log('3. Visit http://localhost:3000/admin to access the admin panel')
    console.log(`4. Login with: ${adminEmail} / ${tempPassword}`)

  } catch (error) {
    console.error('❌ Error seeding database:', error)
    process.exit(1)
  }
}

// Run the seed function
seedDatabase()

