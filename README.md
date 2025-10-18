# Salsabil Restaurant Website

A modern, production-ready Next.js website for Salsabil, a falafel and shawarma restaurant in Berlin. Features a comprehensive admin panel for managing all restaurant settings, reservations, and operations.

## Features

### Public Website
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Reservation System**: Real-time availability checking and booking
- **Menu Display**: Dynamic menu with dietary information
- **Gallery**: Image gallery with lightbox functionality
- **Contact Form**: Integrated contact form with email notifications
- **SEO Optimized**: Meta tags, Open Graph, and structured data

### Admin Panel
- **Complete Settings Management**: Edit every aspect of the site through a user-friendly interface
- **Draft & Publish Workflow**: Make changes safely with draft/publish system
- **Rollback Capability**: Revert to previous settings versions
- **Audit Logs**: Track all changes with detailed logs
- **Reservation Management**: View, confirm, and manage bookings
- **Table Management**: Configure restaurant tables and capacity
- **Blackout Management**: Set unavailable time periods
- **Real-time Availability**: Preview availability for any date/party size

## Tech Stack

- **Frontend**: Next.js 15, React 18, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui components
- **Database**: Firebase Firestore
- **Authentication**: Firebase Auth
- **Email**: Nodemailer with SMTP
- **Validation**: Zod schemas
- **Maps**: Leaflet with OpenStreetMap
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ and pnpm
- Firebase project with Firestore enabled
- SMTP email service (Ethereal for development)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd salsabil
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env.local
   ```
   
   Fill in your Firebase and SMTP credentials:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
   NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abcdef
   FIREBASE_SERVICE_ACCOUNT_JSON={"type":"service_account",...}
   ADMIN_EMAIL=salsabil.2-salim@web.de
   SMTP_HOST=smtp.ethereal.email
   SMTP_PORT=587
   SMTP_USER=your_ethereal_username
   SMTP_PASS=your_ethereal_password
   ```

4. **Set up Firebase**
   - Create a Firebase project
   - Enable Firestore Database
   - Create a service account and download the JSON key
   - Deploy Firestore rules from `firestore.rules`
   - Deploy indexes from `firestore.indexes.json`

5. **Seed the database**
   ```bash
   pnpm seed
   ```

6. **Start the development server**
   ```bash
   pnpm dev
   ```

7. **Access the application**
   - Website: http://localhost:3000
   - Admin Panel: http://localhost:3000/admin
   - Login with the credentials provided by the seed script

## Project Structure

```
salsabil/
├── app/                    # Next.js app directory
│   ├── admin/             # Admin panel pages
│   ├── api/               # API routes
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── admin/            # Admin panel components
│   └── ui/               # Reusable UI components
├── config/               # Configuration files
├── lib/                  # Utility functions
├── schemas/              # Zod validation schemas
├── scripts/              # Build and seed scripts
├── types/                # TypeScript type definitions
└── firestore.rules       # Firestore security rules
```

## Configuration

The site is fully configurable through the admin panel. All settings are stored in Firestore and can be managed through the Settings page:

- **Brand**: Name, colors, fonts, hero content
- **Business**: Contact info, address, cuisine types
- **Hours**: Operating hours, booking rules
- **Booking**: Reservation settings, email templates
- **Menu**: Dynamic menu with sections and items
- **Gallery**: Image gallery management
- **SEO**: Meta tags and social media
- **Features**: Feature flags and advanced settings

## API Endpoints

### Public APIs
- `GET /api/config` - Get public site configuration
- `GET /api/availability` - Check reservation availability
- `POST /api/reservations` - Create a reservation
- `GET /api/reservations/[code]` - Get reservation details
- `POST /api/reservations/[code]/confirm` - Confirm reservation
- `POST /api/reservations/[code]/cancel` - Cancel reservation
- `POST /api/contact` - Submit contact form

### Admin APIs
- `GET /api/admin/settings` - Get all settings
- `PUT /api/admin/settings/draft` - Save draft settings
- `POST /api/admin/settings/publish` - Publish settings
- `POST /api/admin/settings/rollback` - Rollback to previous version
- `GET /api/admin/settings/versions` - Get settings versions
- `GET/POST/PATCH/DELETE /api/admin/tables` - Manage tables
- `GET/POST/PATCH/DELETE /api/admin/blackouts` - Manage blackouts
- `POST /api/admin/session` - Admin authentication
- `DELETE /api/admin/session` - Admin logout

## Deployment

### Vercel (Recommended)

1. **Connect your repository to Vercel**
2. **Set environment variables** in Vercel dashboard
3. **Deploy** - Vercel will automatically build and deploy

### Other Platforms

1. **Build the application**
   ```bash
   pnpm build
   ```

2. **Start the production server**
   ```bash
   pnpm start
   ```

3. **Set up environment variables** on your hosting platform

## Security

- **Firestore Rules**: All public access is blocked; all operations go through Next.js API routes
- **Admin Authentication**: Firebase Auth with role-based access control
- **Input Validation**: Zod schemas validate all inputs
- **Rate Limiting**: Built-in rate limiting for API endpoints
- **CSRF Protection**: Next.js built-in CSRF protection

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, email salsabil.2-salim@web.de or create an issue in the repository.

