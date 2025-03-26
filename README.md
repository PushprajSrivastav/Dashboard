# Dynamic Dashboard with Authentication

A modern dashboard application built with Next.js, featuring authentication, API integration, and a responsive design.

## Features

- User authentication (Login/Logout)
- Protected dashboard routes
- Dynamic data fetching from JSONPlaceholder API
- Search and filter functionality
- Pagination
- Responsive layout with Tailwind CSS
- Dark mode support
- Loading states and error handling

## Tech Stack

- Framework: Next.js (App Router)
- Styling: Tailwind CSS
- Authentication: Mock JWT Token
- API: JSONPlaceholder
- State Management: React Hooks
- Icons: Heroicons

## Getting Started

### Prerequisites

- Node.js 16.8 or later
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd dashboard
```

2. Install dependencies:

```bash
npm install
# or
yarn install
```

3. Run the development server:

```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
src/
├── app/
│   ├── auth/
│   │   └── login/
│   └── dashboard/
│       └── page.tsx
├── components/
│   ├── auth/
│   ├── dashboard/
│   └── ui/
├── lib/
└── hooks/
```

## Authentication

The application uses a mock JWT token for authentication. In a production environment, you would want to replace this with a real authentication service.

- Login credentials can be any valid email and password (6+ characters)
- JWT token is stored in localStorage
- Protected routes redirect to login if no token is present

## API Integration

The dashboard fetches data from the JSONPlaceholder API:

- Endpoint: https://jsonplaceholder.typicode.com/posts
- Data is paginated (5 items per page)
- Search functionality filters by title or ID
- Loading states and error handling implemented

## Styling

The application uses Tailwind CSS for styling with:

- Responsive design
- Dark mode support
- Custom color palette
- Hover effects and transitions
- Modern UI components

## Deployment

The application can be deployed on Vercel:

1. Push your code to GitHub
2. Import your repository on Vercel
3. Deploy

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.
