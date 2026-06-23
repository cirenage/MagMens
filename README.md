
# MagMens Foundation Website

A complete, production-quality nonprofit organization website for MagMens Foundation, built with Next.js 15, TypeScript, Tailwind CSS, and Firebase.

## Project Objectives
- Communicate compassion, dignity, and measurable impact.
- Facilitate easy donations, volunteer sign-ups, and partnership enquiries.
- Provide a robust Admin Hub for content management.

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS & shadcn/ui
- **Backend**: Firebase (Authentication, Firestore, Storage)
- **Icons**: Lucide React
- **Validation**: Zod & React Hook Form
- **AI Integration**: Genkit for content drafting and SEO metadata generation

## Local Setup

1. **Clone the repository**
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Environment Variables**:
   Create a `.env.local` file based on `.env.example`.
4. **Firebase Setup**:
   - Create a Firebase project.
   - Enable Authentication (Email/Password).
   - Create a Firestore Database.
   - Enable Cloud Storage.
5. **Security Rules**:
   Deploy the security rules found in the `firebase/rules` directory (to be created in production setup).
6. **First Admin Setup**:
   - Manually create a user in Firebase Auth.
   - Add a document in the `admins` collection with the same `uid`.
7. **Seed Data**:
   Navigate to `/admin/seed` (after logging in) to populate initial site settings and focus areas.

## Deployment
This application is configured for **Firebase App Hosting**. 
The `apphosting.yaml` file controls the runtime environment.

## Payment Configuration
The donation engine is Paystack-ready. Add your Paystack Public and Secret keys to environment variables to enable transaction verification.

## Architecture
- `src/app`: Routes and layouts.
- `src/components`: UI components and page sections.
- `src/firebase`: Initialization and configuration.
- `src/lib/firestore`: Domain-specific CRUD operations.
- `src/ai`: Generative AI flows for content assistance.

## Licensing
Proprietary for MagMens Foundation.
