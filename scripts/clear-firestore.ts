import { config } from 'dotenv'
import { initializeApp, cert } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'
import { getAuth } from 'firebase-admin/auth'

// Load environment variables
config({ path: '.env.local' })

async function clearFirestore() {
  console.log('🧹 Starting Firestore cleanup...')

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
    // List of collections to clear
    const collections = [
      'settings',
      'settings_draft', 
      'reservations',
      'adminUsers',
      'auditLogs'
    ]

    console.log('🗑️  Clearing collections...')
    
    for (const collectionName of collections) {
      console.log(`   Clearing ${collectionName}...`)
      
      const collection = db.collection(collectionName)
      const snapshot = await collection.get()
      
      if (snapshot.empty) {
        console.log(`   ✅ ${collectionName} is already empty`)
        continue
      }

      // Delete documents in batches
      const batch = db.batch()
      let batchCount = 0
      const batchSize = 500 // Firestore batch limit

      snapshot.docs.forEach((doc) => {
        batch.delete(doc.ref)
        batchCount++

        if (batchCount >= batchSize) {
          batch.commit()
          batchCount = 0
        }
      })

      if (batchCount > 0) {
        await batch.commit()
      }

      console.log(`   ✅ Cleared ${snapshot.size} documents from ${collectionName}`)
    }

    // Clear Firebase Auth users (except system users)
    console.log('👤 Clearing admin users...')
    try {
      const listUsersResult = await auth.listUsers()
      const adminUsers = listUsersResult.users.filter(user => 
        user.email && user.email.includes('@') && !user.email.includes('system')
      )

      for (const user of adminUsers) {
        await auth.deleteUser(user.uid)
        console.log(`   ✅ Deleted user: ${user.email}`)
      }

      if (adminUsers.length === 0) {
        console.log('   ✅ No admin users to delete')
      }
    } catch (error: any) {
      if (error.code === 'auth/user-not-found') {
        console.log('   ✅ No users to delete')
      } else {
        console.log('   ⚠️  Could not clear users:', error.message)
      }
    }

    console.log('🎉 Firestore cleanup completed successfully!')
    console.log('')
    console.log('Next steps:')
    console.log('1. Run: pnpm seed (to reseed the database)')
    console.log('2. Or run: pnpm reset (to clear and seed in one command)')

  } catch (error) {
    console.error('❌ Error clearing Firestore:', error)
    process.exit(1)
  }
}

// Run the clear function
clearFirestore()
