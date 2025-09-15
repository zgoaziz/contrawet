# Contract Management App

A full-stack Next.js application for generating and managing rental contracts in Arabic and French.

## Features

- **User Authentication**: Secure login/register system with JWT tokens and bcrypt password hashing
- **Contract Generation**: Create professional rental contracts for houses and garages
- **Bilingual Support**: Generate contracts in both Arabic and French with proper RTL support
- **PDF/Word Export**: Download contracts in PDF or Word format
- **Dashboard**: Manage all your contracts from a centralized dashboard
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Tech Stack

- **Frontend**: Next.js 14, React 19, TypeScript, TailwindCSS
- **Backend**: Next.js API Routes, MongoDB with native driver
- **Authentication**: JWT tokens, bcrypt for password hashing
- **UI Components**: Radix UI primitives with custom styling
- **Database**: MongoDB for storing users and contracts

## Getting Started

### Prerequisites

- Node.js 18+ 
- MongoDB database (local or cloud)
- pnpm (recommended) or npm

### Installation

1. Clone the repository:
\`\`\`bash
git clone <repository-url>
cd contract-management-app
\`\`\`

2. Install dependencies:
\`\`\`bash
pnpm install
\`\`\`

3. Set up environment variables:
Create a `.env.local` file in the root directory:
\`\`\`env
MONGODB_URI=mongodb://localhost:27017/contract_app
# or for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/contract_app

JWT_SECRET=your-super-secret-jwt-key-here
NODE_ENV=development
\`\`\`

4. Start the development server:
\`\`\`bash
pnpm dev
\`\`\`

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

\`\`\`
├── app/                    # Next.js 14 App Router
│   ├── (auth)/            # Authentication pages
│   │   ├── login/         # Login page
│   │   └── register/      # Registration page
│   ├── api/               # API routes
│   │   ├── auth/          # Authentication endpoints
│   │   ├── contracts/     # Contract CRUD operations
│   │   └── generate-contract/ # PDF/Word generation
│   ├── dashboard/         # Protected dashboard pages
│   │   ├── new/          # Create new contract
│   │   └── page.tsx      # Dashboard home
│   ├── generate/         # Public contract generator
│   └── page.tsx          # Landing page
├── components/           # React components
│   ├── contract/        # Contract-related components
│   ├── shared/          # Shared/common components
│   └── ui/              # UI primitives (shadcn/ui)
├── hooks/               # Custom React hooks
├── lib/                 # Utility functions and configurations
│   ├── models/          # TypeScript interfaces
│   ├── auth.ts          # Authentication utilities
│   ├── db-operations.ts # Database operations
│   └── mongodb.ts       # MongoDB connection
└── middleware.ts        # Next.js middleware for route protection
\`\`\`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Create new user account
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user info

### Contracts
- `GET /api/contracts` - Get user's contracts
- `POST /api/contracts` - Create new contract
- `GET /api/contracts/[id]` - Get specific contract
- `DELETE /api/contracts/[id]` - Delete contract

### Contract Generation
- `POST /api/generate-contract?format=pdf` - Generate PDF
- `POST /api/generate-contract?format=docx` - Generate Word document

## Usage

1. **Register/Login**: Create an account or sign in to access the dashboard
2. **Create Contract**: Click "New Contract" to start creating a rental contract
3. **Fill Details**: Enter landlord, tenant, property, and terms information
4. **Preview**: Review the contract in real-time preview
5. **Save & Download**: Save to your dashboard and download as PDF/Word

## Database Schema

### Users Collection
\`\`\`typescript
{
  _id: ObjectId
  email: string
  password: string (hashed)
  name: string
  createdAt: Date
  updatedAt: Date
}
\`\`\`

### Contracts Collection
\`\`\`typescript
{
  _id: ObjectId
  userId: ObjectId
  type: 'house' | 'garage'
  language: 'fr' | 'ar'
  landlord: { name, idNumber, idIssueDate, idIssuePlace, address }
  tenant: { name, idNumber, idIssueDate, idIssuePlace, address }
  property: { address, description }
  terms: { startDate, endDate, renewable, monthlyRent, annualRent, securityDeposit, paymentDay, annualIncrease }
  additionalClauses: string
  createdAt: Date
  updatedAt: Date
}
\`\`\`

## Security Features

- JWT-based authentication with HTTP-only cookies
- Password hashing with bcrypt
- Route protection middleware
- Input validation and sanitization
- CORS protection
- Secure headers

## Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms
1. Build the application: `pnpm build`
2. Start the production server: `pnpm start`
3. Ensure MongoDB connection and environment variables are configured

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.
